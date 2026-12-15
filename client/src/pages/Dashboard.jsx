import { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  ChevronDown,
  ArrowRight,
  Folder,
  CheckCircle2,
  X,
  CircleAlert,
  UploadCloud,
  Video,
} from "lucide-react";
import { useAuth } from "../lib/auth.jsx";
import { api } from "../lib/api.js";
import { Button } from "../components/ui/Button.jsx";

const STATUS_LABELS = {
  draft: "Draft",
  uploading: "Uploading",
  queued: "Queued",
  transcribing: "Transcribing",
  preparing: "Preparing",
  ready: "Ready",
  failed: "Failed",
  archived: "Archived",
};

const PROCESSING_STATUSES = new Set(["uploading", "queued", "transcribing", "preparing"]);

function formatDuration(ms) {
  if (!ms) return "—";
  const totalSeconds = Math.round(ms / 1000);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

function statusLabel(status) {
  return STATUS_LABELS[status] || "Unknown";
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { workspace, refreshBalance, refreshUnread } = useAuth();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("recent"); // "recent" | "title"
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [showAllFolders, setShowAllFolders] = useState(false);
  const [folderModalOpen, setFolderModalOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [creatingFolder, setCreatingFolder] = useState(false);
  const [folderError, setFolderError] = useState("");
  const [toast, setToast] = useState(null);
  const [projects, setProjects] = useState([]);
  const [total, setTotal] = useState(0);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [clientsError, setClientsError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const fetchClients = useCallback(async () => {
    try {
      const data = await api.get("/api/clients");
      setClients(data.items || []);
      setClientsError(null);
    } catch (err) {
      setClientsError(err.message || "Could not load client folders.");
    }
  }, []);

  useEffect(() => {
    refreshBalance();
    refreshUnread();
    fetchClients();
  }, [refreshBalance, refreshUnread, fetchClients]);

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(
      async () => {
        setLoading(true);
        try {
          const params = new URLSearchParams({ limit: "24", sort: sortBy });
          if (search.trim()) params.set("q", search.trim());
          if (selectedFolder) params.set("clientId", selectedFolder);
          const data = await api.get(`/api/projects?${params.toString()}`);
          if (cancelled) return;
          setProjects(data.items || []);
          setTotal(data.total ?? (data.items || []).length);
          setError(null);
        } catch (err) {
          if (cancelled) return;
          setProjects([]);
          setTotal(0);
          setError(err.message || "Could not load your projects.");
        } finally {
          if (!cancelled) setLoading(false);
        }
      },
      search.trim() ? 250 : 0
    );
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [search, sortBy, selectedFolder, refreshKey]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(timer);
  }, [toast]);

  const activeFolder = useMemo(
    () => clients.find((client) => client.id === selectedFolder) || null,
    [clients, selectedFolder]
  );

  const handleCreateFolder = async (e) => {
    e.preventDefault();
    const trimmed = newFolderName.trim();
    if (!trimmed || creatingFolder) return;
    setCreatingFolder(true);
    setFolderError("");
    try {
      await api.post("/api/clients", { name: trimmed });
      setNewFolderName("");
      setFolderModalOpen(false);
      setToast({ title: "Client folder created", message: trimmed });
      await fetchClients();
    } catch (err) {
      setFolderError(err.message || "Could not create the folder.");
    } finally {
      setCreatingFolder(false);
    }
  };

  const openFolderModal = () => {
    setFolderError("");
    setNewFolderName("");
    setFolderModalOpen(true);
  };

  const visibleFolders = showAllFolders ? clients : clients.slice(0, 3);
  const hasFilters = Boolean(search.trim() || selectedFolder);
  const clearFilters = () => {
    setSearch("");
    setSelectedFolder(null);
  };

  return (
    <div className="app-page dashboard">
      <header className="page-header">
        <div>
          <span className="label">STUDIO WORKSPACE · {workspace?.name?.toUpperCase() || "STUDIO"}</span>
          <h1>Your studio</h1>
        </div>
        <Button onClick={() => navigate("/app/new")}>
          <Plus size={16} /> New project
        </Button>
      </header>

      <div className="toolbar">
        <label className="search">
          <Search size={17} />
          <input
            placeholder="Search projects"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <div className="tabs">
          <button type="button" className="active">
            All projects
          </button>
        </div>
        <button
          type="button"
          className="filter-button"
          onClick={() => setSortBy((s) => (s === "recent" ? "title" : "recent"))}
        >
          {sortBy === "recent" ? "Last edited" : "Title A–Z"} <ChevronDown size={14} />
        </button>
      </div>

      <section className="folders">
        <div className="subhead">
          <h2>Client folders</h2>
          {clients.length > 3 && (
            <button type="button" onClick={() => setShowAllFolders((v) => !v)}>
              {showAllFolders ? "Show fewer" : "View all"} <ArrowRight size={14} />
            </button>
          )}
        </div>
        <div className="folder-grid">
          {visibleFolders.map((folder) => (
            <button
              type="button"
              className="folder-card"
              key={folder.id}
              style={{
                borderColor: selectedFolder === folder.id ? "var(--ink)" : undefined,
              }}
              onClick={() => setSelectedFolder((curr) => (curr === folder.id ? null : folder.id))}
            >
              <Folder size={20} />
              <div>
                <b>{folder.name}</b>
                <span>
                  {folder.projectCount} {folder.projectCount === 1 ? "project" : "projects"}
                </span>
              </div>
              <ArrowRight size={16} />
            </button>
          ))}
          <button type="button" className="folder-card new-folder" onClick={openFolderModal}>
            <Plus size={18} /> New folder
          </button>
        </div>
        {clientsError && (
          <div className="inline-error">
            <CircleAlert size={15} />
            <span>{clientsError}</span>
            <button type="button" onClick={fetchClients}>
              Retry
            </button>
          </div>
        )}
        {!clientsError && clients.length === 0 && (
          <p className="folder-hint">
            No client folders yet. Create one to group projects by client.
          </p>
        )}
      </section>

      <section className="projects">
        <div className="subhead">
          <h2>{activeFolder ? activeFolder.name : "Recent projects"}</h2>
          {activeFolder ? (
            <button type="button" onClick={() => setSelectedFolder(null)}>
              Clear folder <X size={14} />
            </button>
          ) : (
            <span>
              {total} {total === 1 ? "project" : "projects"}
            </span>
          )}
        </div>

        {loading ? (
          <div className="project-grid">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="project-card skeleton">
                <div className="project-thumb skeleton" />
                <div className="project-info skeleton">
                  <div>
                    <b>Loading...</b>
                    <span>Loading...</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="error-state">
            <CircleAlert size={25} />
            <h2>We couldn&apos;t load your projects.</h2>
            <p>{error}</p>
            <Button variant="outline" onClick={() => setRefreshKey((key) => key + 1)}>
              Try again
            </Button>
          </div>
        ) : projects.length > 0 ? (
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.id || project._id}
                project={project}
                onOpen={() => {
                  const pid = project.id || project._id;
                  if (PROCESSING_STATUSES.has(project.status)) {
                    navigate(`/app/projects/${pid}/processing`);
                  } else {
                    navigate(`/app/projects/${pid}/edit`);
                  }
                }}
              />
            ))}
          </div>
        ) : hasFilters ? (
          <div className="empty-state">
            <div className="empty-art">
              <Search size={25} />
            </div>
            <h2>No projects match.</h2>
            <p>Try a different search, or clear the folder filter.</p>
            <Button variant="outline" onClick={clearFilters}>
              Clear filters
            </Button>
          </div>
        ) : (
          <EmptyState onClick={() => navigate("/app/new")} />
        )}
      </section>

      {folderModalOpen && (
        <div className="modal-backdrop" onClick={() => setFolderModalOpen(false)}>
          <div className="modal editorial-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setFolderModalOpen(false)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
            <span className="label">NEW CLIENT FOLDER</span>
            <h2>Organize by client.</h2>
            <form className="modal-form" onSubmit={handleCreateFolder}>
              <label className="field">
                <span>Client or folder name</span>
                <input
                  type="text"
                  placeholder="e.g. Dharma Productions"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  required
                  maxLength={80}
                />
              </label>
              {folderError && (
                <div className="modal-status error" role="alert">
                  {folderError}
                </div>
              )}
              <div className="modal-actions">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setFolderModalOpen(false)}
                  disabled={creatingFolder}
                >
                  Cancel
                </Button>
                <Button type="submit" loading={creatingFolder}>
                  Create folder
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast">
          <CheckCircle2 size={18} />
          <div>
            <b>{toast.title}</b>
            <span>{toast.message}</span>
          </div>
          <button type="button" onClick={() => setToast(null)} aria-label="Dismiss">
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  const processing = PROCESSING_STATUSES.has(project.status);
  const label = statusLabel(project.status);
  const meta = [formatDuration(project.durationMs), project.clientName, label]
    .filter(Boolean)
    .join(" · ");

  return (
    <button type="button" className="project-card" onClick={onOpen}>
      <div className={`project-thumb ${project.style?.filter || ""}`}>
        {project.thumbnailUrl ? (
          <img src={project.thumbnailUrl} alt="" />
        ) : (
          <span className="thumb-placeholder" aria-hidden><Video size={22} /></span>
        )}
        <span className="duration">{formatDuration(project.durationMs)}</span>
        {processing && (
          <div className="processing-mask">
            <span>{label}</span>
          </div>
        )}
      </div>
      <div className="project-info">
        <div>
          <b>{project.title}</b>
          <span>{meta}</span>
        </div>
      </div>
    </button>
  );
}

function EmptyState({ onClick }) {
  return (
    <div className="empty-state">
      <div className="empty-art">
        <Video size={25} />
        <span />
        <span />
      </div>
      <h2>Your first cut starts here.</h2>
      <p>Upload a video and get a polished first caption pass in a few minutes.</p>
      <Button onClick={onClick}>
        <UploadCloud size={16} /> Upload video
      </Button>
      <small>MP4, MOV or WebM · Up to 4K</small>
    </div>
  );
}
