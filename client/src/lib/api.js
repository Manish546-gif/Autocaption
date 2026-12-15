const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

function getCsrfHeader() {
  return { "x-requested-with": "subscript" };
}

export async function apiFetch(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...getCsrfHeader(),
      ...(options.headers || {}),
    },
    ...options,
  });

  const contentType = res.headers.get("content-type");
  const isJson = contentType?.includes("application/json");
  const data = isJson ? await res.json() : await res.text();

  if (!res.ok) {
    const error = new Error(data?.error?.message || `HTTP ${res.status}`);
    error.status = res.status;
    error.code = data?.error?.code;
    error.details = data?.error?.details;
    throw error;
  }

  return data;
}

export const api = {
  get: (path, options) => apiFetch(path, { ...options, method: "GET" }),
  post: (path, body, options) =>
    apiFetch(path, { ...options, method: "POST", body: JSON.stringify(body) }),
  patch: (path, body, options) =>
    apiFetch(path, { ...options, method: "PATCH", body: JSON.stringify(body) }),
  put: (path, body, options) =>
    apiFetch(path, { ...options, method: "PUT", body: JSON.stringify(body) }),
  delete: (path, options) => apiFetch(path, { ...options, method: "DELETE" }),
};

/**
 * Finish an upload session.
 *
 * The tus finalisation (ffprobe + storage move) runs after the transfer
 * response, so the server may still be preparing the file. The API answers
 * `UPLOAD_FINALIZING` while that is the case — retry a few times before
 * giving up and showing the error to the user.
 */
export async function completeUploadSession(uploadId, { attempts = 4, delayMs = 2000 } = {}) {
  let lastError = null;
  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      return await api.post(`/api/uploads/${uploadId}/complete`);
    } catch (error) {
      lastError = error;
      const retryable = error.code === "UPLOAD_FINALIZING" || error.code === "UPLOAD_INCOMPLETE";
      if (!retryable || attempt === attempts - 1) throw error;
      await new Promise((resolve) => setTimeout(resolve, delayMs * (attempt + 1)));
    }
  }
  throw lastError;
}

/**
 * Extract the server's structured error from a failed tus request.
 *
 * The tus client turns any non-2xx response into an opaque Error whose
 * message contains the raw response text. The API already answers with
 * `{ error: { code, message } }`, so we dig that out and re-throw it as a
 * normal API error — otherwise the user sees tus internals instead of the
 * server's own explanation (for example "File contents are not MP4/MOV").
 */
async function readServerError(error) {
  const response = error?.originalResponse;
  if (response && typeof response.text === "function") {
    try {
      const parsed = JSON.parse(await response.text());
      if (parsed?.error?.message) return parsed.error;
    } catch {
      // The body was already consumed or is not JSON — try the message below.
    }
  }
  const match = String(error?.message || "").match(/response text:\s*(\{[\s\S]*\})\s*$/);
  if (match) {
    try {
      const parsed = JSON.parse(match[1]);
      if (parsed?.error?.message) return parsed.error;
    } catch {
      // Not JSON after all — fall back to the original message.
    }
  }
  return null;
}

/**
 * Resumable upload through Uppy's tus plugin.
 *
 * The tus endpoint on the server is the real one: it persists the file in
 * chunks, resumes interrupted transfers and reports progress from the actual
 * bytes sent — never a simulated timer.
 */
export async function uploadFile(sessionId, file, onProgress) {
  const [{ default: Uppy }, { default: Tus }] = await Promise.all([
    import("@uppy/core"),
    import("@uppy/tus"),
  ]);

  const uppy = new Uppy({
    autoProceed: false,
    allowMultipleUploadBatches: false,
    restrictions: {
      maxFileSize: 1024 * 1024 * 1024,
      allowedFileTypes: ["video/mp4", "video/quicktime", "video/webm", "video/x-m4v"],
    },
  });

  uppy.use(Tus, {
    endpoint: `${API_BASE}/api/uploads/tus`,
    headers: getCsrfHeader(),
    withCredentials: true,
    retryDelays: [0, 1000, 3000, 5000, 10000],
    chunkSize: 10 * 1024 * 1024,
  });

  const fileId = uppy.addFile({
    name: file.name,
    type: file.type || "application/octet-stream",
    data: file,
    source: "Local",
    meta: { uploadId: sessionId },
  });

  const handleProgress = (currentFile, progress) => {
    if (!onProgress || currentFile.id !== fileId) return;
    const total = progress.bytesTotal || currentFile.size || 0;
    if (!total) return;
    onProgress(Math.min(100, Math.round((progress.bytesUploaded / total) * 100)));
  };
  uppy.on("upload-progress", handleProgress);

  try {
    const result = await uppy.upload();
    if (result.failed?.length) {
      throw result.failed[0].error || new Error("Upload failed");
    }
    return result.successful[0] || null;
  } catch (error) {
    const serverError = await readServerError(error);
    if (serverError) {
      const wrapped = new Error(serverError.message);
      wrapped.code = serverError.code;
      wrapped.status = error?.status;
      throw wrapped;
    }
    throw error;
  } finally {
    uppy.off("upload-progress", handleProgress);
    uppy.cancelAll();
    uppy.destroy();
  }
}
