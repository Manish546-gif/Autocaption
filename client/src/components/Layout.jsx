import { useState, useCallback, useEffect } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  Grid2x2,
  UploadCloud,
  Zap,
  X,
  Menu,
  MoreHorizontal,
  LogOut,
  Settings,
  HelpCircle,
  Shield,
  Gift,
  Users,
  Bell,
} from "lucide-react";
import { useAuth } from "../lib/auth.jsx";
import { api } from "../lib/api.js";
import { Button } from "./ui/Button.jsx";

export default function Layout() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [modal, setModal] = useState(null); // "help" | "settings"
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [notificationsError, setNotificationsError] = useState("");
  const [studioName, setStudioName] = useState("");
  const [userName, setUserName] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  const { user, workspace, balanceSeconds, availableSeconds, logout, setUser, setWorkspace, unreadNotifications, refreshUnread } =
    useAuth();

  const loadNotifications = useCallback(async () => {
    setNotificationsError("");
    try {
      const data = await api.get("/api/notifications?limit=20");
      setNotifications(data.items || []);
    } catch (err) {
      setNotificationsError(err.message || "Could not load notifications.");
    }
  }, []);

  useEffect(() => {
    if (!notificationsOpen) return;
    loadNotifications();
  }, [notificationsOpen, loadNotifications]);

  const markAllRead = async () => {
    try {
      await api.post("/api/notifications/read", { all: true, ids: [] });
      await loadNotifications();
      refreshUnread();
    } catch (err) {
      setNotificationsError(err.message || "Could not mark the notifications as read.");
    }
  };

  const openNotification = async (item) => {
    if (!item.readAt) {
      try {
        await api.post("/api/notifications/read", { all: false, ids: [item.id] });
        refreshUnread();
      } catch {
        // A failed read receipt must not block navigation.
      }
    }
    setNotificationsOpen(false);
    if (item.link) navigate(item.link);
  };

  const isAdmin = user?.role === "super_admin" || user?.role === "support_admin";
  const navItems = [
    { path: "/app", label: "Projects", icon: Grid2x2, end: true },
    { path: "/app/clients", label: "Clients", icon: Users },
    { path: "/app/new", label: "New caption", icon: UploadCloud },
    { path: "/app/billing", label: "Billing", icon: Zap },
    { path: "/app/gifts", label: "Gifts", icon: Gift },
    ...(isAdmin ? [{ path: "/app/admin", label: "Admin", icon: Shield }] : []),
  ];

  const handleLogout = async () => {
    setUserMenuOpen(false);
    await logout();
    navigate("/login", { replace: true });
  };

  const openSettings = () => {
    setUserName(user?.name || "");
    setStudioName(workspace?.name || "");
    setSaveMessage("");
    setMenuOpen(false);
    setUserMenuOpen(false);
    setModal("settings");
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveMessage("");
    try {
      const res = await api.patch("/api/profile", {
        name: userName.trim() || undefined,
        studioName: studioName.trim() || undefined,
      });
      if (res?.user) setUser(res.user);
      if (res?.workspace) setWorkspace(res.workspace);
      setSaveMessage("Settings saved.");
    } catch (err) {
      setSaveMessage(err.message || "Could not save settings.");
    } finally {
      setSaving(false);
    }
  };

  const formatMinutes = (seconds) => {
    const mins = Math.floor(seconds / 60);
    return `${mins} min${mins !== 1 ? "s" : ""}`;
  };

  return (
    <div className="app-shell">
      <aside className={`app-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="sidebar-top">
          <button type="button" className="logo" onClick={() => navigate("/")} aria-label="Subscript home">
            <span className="logo-mark">
              <span />
              <span />
              <span />
            </span>
            SUBSCRIPT
          </button>
          <button type="button" className="sidebar-close" onClick={() => setMenuOpen(false)} aria-label="Close sidebar">
            <X size={18} />
          </button>
        </div>

        <nav>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setMenuOpen(false)}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="token-card" onClick={() => navigate("/app/billing")} role="button" tabIndex={0}>
            <div>
              <span>{formatMinutes(availableSeconds)}</span>
              <Zap size={14} />
            </div>
            <div className="mini-progress">
              <span
                style={{
                  width: `${balanceSeconds > 0 && availableSeconds >= 0 ? Math.min(100, (availableSeconds / balanceSeconds) * 100) : 0}%`,
                }}
              />
            </div>
            <small>Token balance</small>
          </div>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setModal("help");
            }}
          >
            <HelpCircle size={18} /> Help &amp; shortcuts
          </button>
          <button type="button" onClick={openSettings}>
            <Settings size={18} /> Settings
          </button>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setNotificationsOpen((open) => !open);
            }}
          >
            <Bell size={18} /> Notifications
            {unreadNotifications > 0 ? (
              <span className="unread-badge">{unreadNotifications > 99 ? "99+" : unreadNotifications}</span>
            ) : null}
          </button>

          <div className="profile">
            <span>{user?.name?.charAt(0).toUpperCase() || "U"}</span>
            <div>
              <b>{user?.name || "User"}</b>
              <small>{workspace?.name || "Studio"}</small>
            </div>
            <button
              type="button"
              className="user-menu-toggle"
              aria-label="Account menu"
              onClick={(e) => {
                e.stopPropagation();
                setUserMenuOpen((open) => !open);
              }}
            >
              <MoreHorizontal size={17} />
            </button>
          </div>
        </div>
      </aside>

      {menuOpen && (
        <div className="sidebar-backdrop" onClick={() => setMenuOpen(false)} />
      )}

      {notificationsOpen && (
        <div className="notification-panel" role="dialog" aria-label="Notifications">
          <div className="notification-head">
            <span className="label">NOTIFICATIONS</span>
            <div>
              <button type="button" onClick={markAllRead} disabled={!unreadNotifications}>
                Mark all read
              </button>
              <button
                type="button"
                onClick={() => setNotificationsOpen(false)}
                aria-label="Close notifications"
              >
                <X size={15} />
              </button>
            </div>
          </div>
          {notificationsError ? (
            <p className="notification-error" role="alert">{notificationsError}</p>
          ) : null}
          <div className="notification-list">
            {notifications.length === 0 ? (
              <p className="library-note">No notifications yet.</p>
            ) : (
              notifications.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={`notification-item ${item.readAt ? "" : "unread"}`}
                  onClick={() => openNotification(item)}
                >
                  <b>{item.title}</b>
                  <span>{item.body}</span>
                  <small>
                    {item.createdAt ? new Date(item.createdAt).toLocaleString() : ""}
                    {item.readAt ? "" : " · unread"}
                  </small>
                </button>
              ))
            )}
          </div>
        </div>
      )}

      <div className="app-content">
        <div className="mobile-appbar">
          <button type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Menu size={20} />
          </button>
          <button type="button" className="logo" onClick={() => navigate("/")}>
            <span className="logo-mark">
              <span />
              <span />
              <span />
            </span>
            SUBSCRIPT
          </button>
          <span>{user?.name?.charAt(0).toUpperCase() || "U"}</span>
        </div>

        <Outlet />

        {userMenuOpen && (
          <div className="user-menu-backdrop" onClick={() => setUserMenuOpen(false)} />
        )}
        {userMenuOpen && (
          <div className="user-menu">
            <button type="button" onClick={() => { navigate("/app"); setUserMenuOpen(false); }}>
              <Grid2x2 size={15} /> Projects
            </button>
            <button type="button" onClick={() => { navigate("/app/new"); setUserMenuOpen(false); }}>
              <UploadCloud size={15} /> New caption
            </button>
            <button type="button" onClick={() => { navigate("/app/billing"); setUserMenuOpen(false); }}>
              <Zap size={15} /> Billing
            </button>
            <button type="button" onClick={openSettings}>
              <Settings size={15} /> Settings
            </button>
            <button type="button" onClick={handleLogout} className="danger">
              <LogOut size={15} /> Log out
            </button>
          </div>
        )}
      </div>

      {modal === "help" && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal editorial-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setModal(null)} aria-label="Close">
              <X size={18} />
            </button>
            <span className="label">HELP &amp; SHORTCUTS</span>
            <h2>Editor keyboard shortcuts.</h2>
            <div className="shortcuts-list">
              <div><span>Play / Pause preview</span><kbd>Space</kbd></div>
              <div><span>Undo last transcript edit</span><kbd>Ctrl / Cmd + Z</kbd></div>
              <div><span>Redo transcript edit</span><kbd>Ctrl / Cmd + Shift + Z</kbd></div>
              <div><span>Split caption at the selected word</span><kbd>Enter</kbd></div>
              <div><span>Save transcript</span><kbd>Ctrl / Cmd + S</kbd></div>
            </div>
            <div className="modal-actions">
              <Button variant="outline" onClick={() => setModal(null)}>Close</Button>
              <Button onClick={() => { setModal(null); navigate("/app/new"); }}>New caption</Button>
            </div>
          </div>
        </div>
      )}

      {modal === "settings" && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal editorial-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setModal(null)} aria-label="Close">
              <X size={18} />
            </button>
            <span className="label">STUDIO SETTINGS</span>
            <h2>Account &amp; workspace.</h2>
            <form className="modal-form" onSubmit={handleSaveSettings}>
              <label className="field">
                <span>Your name</span>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  required
                />
              </label>
              <label className="field">
                <span>Studio / workspace name</span>
                <input
                  type="text"
                  value={studioName}
                  onChange={(e) => setStudioName(e.target.value)}
                  required
                />
              </label>
              {saveMessage && <div className="modal-status">{saveMessage}</div>}
              <div className="modal-actions">
                <Button type="button" variant="outline" onClick={() => setModal(null)}>Close</Button>
                <Button type="submit" loading={saving}>Save changes</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
