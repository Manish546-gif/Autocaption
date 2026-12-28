import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource-variable/manrope/index.css";
import { Signal } from "./Signal";
import { Speech } from "./Transcript";
import {
  lazy,
  Suspense,
  useState,
  useEffect,
  useRef,
  type FormEvent,
} from "react";
const Editor = lazy(() => import("./Editor"));
import { createRoot } from "react-dom/client";
import {
  AudioLines,
  ArrowRight,
  ArrowUpRight,
  Clapperboard,
  CloudUpload,
  Coins,
  Download,
  Film,
  FolderOpen,
  LogOut,
  Plus,
  RefreshCw,
  ShieldCheck,
  Wallet,
  LoaderCircle,
  CheckCircle2,
  TriangleAlert,
  Clock3,
  Search,
  X,
} from "lucide-react";
import "./styles.css";
type User = { _id: string; email: string; coins: number; role: string };
type Context = {
  user: User | null;
  local: boolean;
  reviewOnly?: boolean;
  pending?: boolean;
  google: boolean;
  maxBytes: number;
  maxSeconds: number;
};
type Project = {
  _id: string;
  name: string;
  size: number;
  created: string;
  state: string;
  duration?: number;
  speechJob?: string;
  transcript?: string;
  error?: string;
};
type Entry = {
  _id: string;
  delta: number;
  reason: string;
  created: string;
  actor?: string;
  user: string;
  note?: string;
};
type Report = {
  users: User[];
  jobs: {
    _id: string;
    owner: string;
    kind: string;
    state: string;
    cost: number;
    created: string;
  }[];
  usage: { _id: string; total: number; count: number }[];
  grants: Entry[];
};
async function api(path: string, data?: unknown) {
  const r = await fetch(
    "/api/" + path,
    data === undefined
      ? {}
      : {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        },
  );
  const body = await r.json().catch(() => null);
  if (!r.ok)
    throw Error(
      body?.error ||
        (r.status === 429
          ? "Too many attempts. Try again shortly."
          : "Request failed. Please retry."),
    );
  return body;
}
const date = (s: string) =>
  new Date(s).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
function Brand() {
  return (
    <div className="brand">
      <i>
        <AudioLines size={23} />
      </i>
      Auto Caption <span>Studio</span>
    </div>
  );
}
function Login({ ctx, reload }: { ctx: Context; reload: () => Promise<void> }) {
  const [signup, setSignup] = useState(false),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      await api(
        signup ? "auth/signup" : "auth/login",
        Object.fromEntries(new FormData(e.currentTarget)),
      );
      await reload();
    } catch (e) {
      setMessage((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="login">
      <section className="art">
        <Brand />
        <div className="poster">
          <div className="headline">
            Sound into
            <br />
            <em>words.</em>
          </div>
        </div>
        <Signal />
        <div className="artfoot">
          <span>01 &nbsp; / &nbsp; AUDIO</span>
          <span className="ruler"></span>
          <span>02 &nbsp; / &nbsp; TEXT</span>
        </div>
      </section>
      <section className="signin">
        <Brand />
        <form onSubmit={submit}>
          <div className="eyebrow">
            <span className="lamp" />{" "}
            {signup ? "NEW WORKSPACE" : "STUDIO ACCESS"}
          </div>
          <h1>{signup ? "Create account" : "Welcome back"}</h1>
          <p>
            {signup
              ? "Save your videos and track your credits."
              : "Sign in to manage your video projects."}
          </p>
          {ctx.google && (
            <>
              <button
                type="button"
                className="google"
                onClick={async () => {
                  try {
                    location.href = (await api("auth/google", {})).url;
                  } catch (e) {
                    setMessage((e as Error).message);
                  }
                }}
              >
                Continue with Google <ArrowUpRight size={17} />
              </button>
              <div className="or">or use email</div>
            </>
          )}
          <label>
            Email address
            <input
              name="email"
              required
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              required
              minLength={10}
              maxLength={128}
              name="password"
              placeholder="At least 10 characters"
              autoComplete={signup ? "new-password" : "current-password"}
            />
          </label>
          {message && <p role="alert">{message}</p>}
          {ctx.pending && (
            <p role="status">
              Client review is awaiting database setup. Sign-in is unavailable.
            </p>
          )}
          <button className="primary" disabled={busy || ctx.pending}>
            {busy ? "Please wait…" : signup ? "Create account" : "Sign in"}{" "}
            <ArrowRight size={18} />
          </button>
          {!ctx.reviewOnly && (
            <p className="switch">
              {signup ? "Already registered?" : "New to the studio?"}{" "}
              <button
                type="button"
                onClick={() => {
                  setSignup(!signup);
                  setMessage("");
                }}
              >
                {signup ? "Sign in" : "Create account"}
              </button>
            </p>
          )}
          {ctx.local && (
            <small>
              Local workspace · Use a test email and a unique password.
            </small>
          )}
        </form>
      </section>
    </main>
  );
}
function put(
  file: File,
  url: string,
  type: string,
  progress: (n: number) => void,
) {
  return new Promise<void>((resolve, reject) => {
    const req = new XMLHttpRequest();
    req.open("PUT", url);
    req.setRequestHeader("Content-Type", type);
    req.upload.onprogress = (e) =>
      progress(Math.round((100 * e.loaded) / file.size));
    req.onload = () =>
      req.status >= 200 && req.status < 300
        ? resolve()
        : reject(Error("Upload declined. Please try again."));
    req.timeout = 900000;
    req.onerror = req.ontimeout = () =>
      reject(Error("Transfer interrupted. Check your connection."));
    req.send(file);
  });
}
function Projects({
  ctx,
  reload,
}: {
  ctx: Context;
  reload: () => Promise<void>;
}) {
  const [selected, open] = useState<Project>();
  const [editing, edit] = useState<Project>();
  const [projects, set] = useState<Project[]>([]),
    [loading, setLoading] = useState(true),
    [progress, track] = useState<number | null>(null),
    [error, alert] = useState(""),
    [drag, setDrag] = useState(false),
    [file, select] = useState<File | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const [before, page] = useState<string[]>([]);
  const cursor = before.at(-1);
  async function refresh() {
    try {
      set(
        await api(
          "projects" + (cursor ? "?before=" + encodeURIComponent(cursor) : ""),
        ),
      );
    } catch (e) {
      alert((e as Error).message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    refresh();
    const timer = setInterval(refresh, 4000);
    return () => clearInterval(timer);
  }, [cursor]);
  async function upload(f?: File) {
    if (!f || progress !== null) return;
    alert("");
    select(f);
    const ext = f.name.split(".").pop()?.toLowerCase();
    const type =
      ext === "mov"
        ? "video/quicktime"
        : ext === "webm"
          ? "video/webm"
          : ext === "mp4"
            ? "video/mp4"
            : null;
    if (!type || !f.size || f.size > ctx.maxBytes) {
      alert("Choose a nonempty MP4, MOV or WebM within the size limit.");
      select(null);
      return;
    }
    track(0);
    try {
      const { id, url } = await api("projects", {
        key: crypto.randomUUID(),
        name: f.name,
        type,
        size: f.size,
      });
      try {
        await put(f, url, type, track);
      } catch (error) {
        await api("projects/" + id + "/abort", {}).catch(() => {});
        throw error;
      }
      await api("projects/" + id + "/complete", {});
      page([]);
      if (!cursor) await refresh();
      select(null);
    } catch (e) {
      alert((e as Error).message);
    } finally {
      track(null);
    }
  }
  return (
    <>
      <div className="row">
        <div>
          <h1>
            Your projects<em>.</em>
          </h1>
          <p>Upload a video to get a word-by-word transcript.</p>
        </div>
        <button
          className="primary"
          disabled={progress !== null}
          onClick={() => input.current?.click()}
        >
          <Plus size={18} />
          New project
        </button>
      </div>
      <input
        hidden
        type="file"
        accept=".mp4,.mov,.webm"
        ref={input}
        onChange={(e) => {
          upload(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      <button
        className={"drop " + (drag ? "drag" : "")}
        disabled={progress !== null}
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          upload(e.dataTransfer.files[0]);
        }}
        onClick={() => input.current?.click()}
      >
        <Signal banner />
        <i>
          <CloudUpload size={27} />
        </i>
        {progress === null ? (
          <>
            <strong>
              Drop a video here or <b>browse files</b>
            </strong>
            <span>
              MP4, MOV, WebM · Up to {ctx.maxBytes / 1048576} MB and{" "}
              {Math.floor(ctx.maxSeconds / 60)}m {ctx.maxSeconds % 60}s
            </span>
          </>
        ) : (
          <>
            <strong>
              {file?.name} · {progress}%
            </strong>
            <progress value={progress} max="100" />
          </>
        )}
      </button>
      {error && (
        <p role="alert">
          {error} {file && <button onClick={() => upload(file)}>Retry</button>}
        </p>
      )}
      <div className="row section">
        <h2>Recent projects</h2>
        <button title="Refresh" aria-label="Refresh" onClick={refresh}>
          <RefreshCw size={17} />
        </button>
      </div>
      {!projects.length ? (
        <div className="empty">
          <Clapperboard size={28} />
          <strong>{loading ? "Loading…" : "No videos yet"}</strong>
          <span>Your first upload will appear here.</span>
        </div>
      ) : (
        <div className="cards">
          {projects.map((p) => (
            <article key={p._id}>
              <div className="frame">
                {p.state === "ready" ? (
                  <img alt="" src={"/api/projects/" + p._id + "/thumbnail"} />
                ) : p.state === "failed" ? (
                  <TriangleAlert />
                ) : p.state === "checking" ? (
                  <LoaderCircle className="spin" />
                ) : (
                  <Film />
                )}
                {p.duration && (
                  <small>
                    {Math.floor(p.duration / 60)}:
                    {String(Math.floor(p.duration % 60)).padStart(2, "0")}
                  </small>
                )}
              </div>
              <div className="details">
                <strong title={p.name}>{p.name}</strong>
                <p>
                  {date(p.created)} · {(p.size / 1048576).toFixed(2)} MB
                </p>
                <div className="row">
                  <span className={"badge " + p.state}>
                    {p.state === "ready" ? (
                      <CheckCircle2 size={14} />
                    ) : (
                      <Clock3 size={14} />
                    )}
                    {p.state}
                  </span>
                  {p.state === "ready" && (
                    <a href={"/api/projects/" + p._id + "/download"}>
                      <Download size={16} /> Original
                    </a>
                  )}
                </div>
                {p.error && <p role="alert">{p.error}</p>}
                {p.transcript && (
                  <button className="primary launch" onClick={() => edit(p)}>
                    Open editor <ArrowUpRight size={16} />
                  </button>
                )}
                {p.state === "ready" && (
                  <button className="transcribe" onClick={() => open(p)}>
                    <AudioLines size={18} />
                    {p.transcript
                      ? "View transcript"
                      : p.speechJob
                        ? "Transcription status"
                        : "Transcribe"}
                    <ArrowUpRight size={17} />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
      {editing && (
        <Suspense fallback={<div role="status">Opening editor…</div>}>
          <Editor
            project={editing}
            close={() => {
              edit(undefined);
              refresh();
            }}
          />
        </Suspense>
      )}
      {selected && (
        <Speech
          api={api}
          project={selected}
          edit={() => {
            edit(selected);
            open(undefined);
            refresh();
          }}
          close={() => {
            open(undefined);
            refresh();
            reload().catch(() => {});
          }}
          reload={reload}
        />
      )}
      <div className="row">
        {!!before.length && (
          <button onClick={() => page(before.slice(0, -1))}>Newer</button>
        )}
        {projects.length === 40 && (
          <button onClick={() => page([...before, projects[39].created])}>
            Older
          </button>
        )}
      </div>
    </>
  );
}
function Ledger({ user }: { user: User }) {
  const [entries, set] = useState<Entry[]>([]),
    [error, msg] = useState("");
  useEffect(() => {
    api("ledger")
      .then(set)
      .catch((e) => msg(e.message));
  }, [user.coins]);
  return (
    <>
      <h1>Credits</h1>
      <div className="balance">
        <Coins /> {user.coins} coins available
      </div>
      <h2>Recent activity</h2>
      {error && <p role="alert">{error}</p>}
      <div className="list">
        {entries.map((e) => (
          <div key={e._id}>
            <b>{e.reason === "grant" ? "Admin grant" : e.reason}</b>
            <span>{date(e.created)}</span>
            <strong>
              {e.delta > 0 ? "+" : ""}
              {e.delta}
            </strong>
          </div>
        ))}
      </div>
    </>
  );
}
function Admin({ reload }: { reload: () => Promise<void> }) {
  const [r, set] = useState<Report>(),
    [target, pick] = useState<User>(),
    [q, query] = useState(""),
    [msg, notify] = useState(""),
    [busy, working] = useState(false);
  const key = useRef(crypto.randomUUID());
  async function load(filter = q) {
    try {
      set(await api("admin?q=" + encodeURIComponent(filter)));
    } catch (e) {
      notify((e as Error).message);
    }
  }
  useEffect(() => {
    load();
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    working(true);
    const f = new FormData(e.currentTarget);
    try {
      await api("admin/grants", {
        user: target?._id,
        amount: Number(f.get("amount")),
        note: f.get("note"),
        key: key.current,
      });
      pick(undefined);
      notify("Grant recorded.");
      await load();
      await reload();
    } catch (e) {
      notify((e as Error).message);
    } finally {
      working(false);
    }
  }
  const name = (id: string) => r?.users.find((u) => u._id === id)?.email || id;
  return (
    <>
      <h1>Administration</h1>
      <p>Coin activity across all accounts</p>
      <div className="stats">
        {["signup", "grant", "charge", "refund"].map((reason) => (
          <div key={reason}>
            {reason}
            <strong>
              {r?.usage.find((x) => x._id === reason)?.total ?? 0}
            </strong>
          </div>
        ))}
      </div>
      <h2>Users</h2>
      <form
        className="search"
        onSubmit={(e) => {
          e.preventDefault();
          load();
        }}
      >
        <input
          placeholder="Find exact email"
          value={q}
          onChange={(e) => query(e.target.value)}
        />
        <button>
          <Search size={18} />
          Search
        </button>
      </form>
      {msg && <p role="status">{msg}</p>}
      {target && (
        <form className="grant" onSubmit={submit}>
          <div className="row">
            <b>Grant to {target.email}</b>
            <button type="button" onClick={() => pick(undefined)}>
              <X size={18} />
            </button>
          </div>
          <label>
            Coins
            <input name="amount" type="number" min={1} max={100000} required />
          </label>
          <label>
            Reason
            <input name="note" maxLength={200} required />
          </label>
          <button disabled={busy} className="primary">
            Confirm grant
          </button>
        </form>
      )}
      <div className="list">
        {r?.users.map((u) => (
          <div key={u._id}>
            <b>{u.email}</b>
            <span>{u.coins} coins</span>
            <button
              onClick={() => {
                key.current = crypto.randomUUID();
                notify("");
                pick(u);
              }}
            >
              Grant coins
            </button>
          </div>
        ))}
      </div>
      <h2>Latest jobs</h2>
      <div className="list">
        {r?.jobs.map((j) => (
          <div key={j._id}>
            <b>{name(j.owner)}</b>
            <span>
              {j.kind} · {j.state} · {date(j.created)}
            </span>
            <span>{j.cost} coins</span>
          </div>
        ))}
      </div>
      <h2>Grant history</h2>
      <div className="list">
        {r?.grants.map((g) => (
          <div key={g._id}>
            <b>
              {name(g.user)} · +{g.delta}
            </b>
            <span>{g.note}</span>
            <span>
              {name(g.actor!)} · {date(g.created)}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
import { HashRouter, useLocation, useNavigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
const queries = new QueryClient();
function App() {
  const path = useLocation().pathname.slice(1);
  const view = ["Credits", "Admin"].includes(path) ? path : "Projects";
  const navigate = useNavigate();
  const go = (v: string) => navigate("/" + v);
  const [ctx, set] = useState<Context>(),
    [err, msg] = useState("");
  async function reload() {
    set(await api("me"));
    msg("");
  }
  useEffect(() => {
    reload().catch((e) => msg(e.message));
  }, []);
  const user = ctx?.user;
  useEffect(() => {
    if (!user) return;
    const timer = setInterval(
      () => reload().catch((e) => msg(e.message)),
      15000,
    );
    return () => clearInterval(timer);
  }, [user?._id]);
  if (!ctx)
    return (
      <div className="empty">
        {err || "Opening studio…"}
        {err && <button onClick={reload}>Retry</button>}
      </div>
    );
  if (!user) return <Login ctx={ctx} reload={reload} />;
  return (
    <div className="shell">
      <aside>
        <Brand />
        <nav>
          {[
            "Projects",
            "Credits",
            ...(user.role === "admin" ? ["Admin"] : []),
          ].map((v, i) => {
            const Icon = [FolderOpen, Wallet, ShieldCheck][i];
            return (
              <button
                key={v}
                className={view === v ? "active" : ""}
                onClick={() => go(v)}
              >
                <Icon size={19} />
                {v}
              </button>
            );
          })}
        </nav>
        <header>
          <button onClick={() => go("Credits")}>
            <Coins size={17} />
            {user.coins} coins
          </button>

          <i title={user.email}>{user.email[0].toUpperCase()}</i>
        </header>
        <button
          className="logout"
          aria-label="Sign out"
          title="Sign out"
          onClick={async () => {
            try {
              await api("auth/logout", {});
              go("Projects");
              await reload();
            } catch (e) {
              msg((e as Error).message);
            }
          }}
        >
          <LogOut size={18} />
          <span>Sign out</span>
        </button>
      </aside>
      <div className="workspace">
        <main>
          {err && <p role="alert">{err}</p>}
          {view === "Admin" && user.role === "admin" ? (
            <Admin reload={reload} />
          ) : view === "Credits" ? (
            <Ledger user={user} />
          ) : (
            <Projects ctx={ctx} reload={reload} />
          )}
        </main>
      </div>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <QueryClientProvider client={queries}>
      <App />
    </QueryClientProvider>
  </HashRouter>,
);
