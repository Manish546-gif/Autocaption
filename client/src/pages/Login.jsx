import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useAuth } from "../lib/auth.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Logo } from "../components/ui/Logo.jsx";
import { getGoogleAuthConfig, requestGoogleCredential } from "../lib/google.js";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [google, setGoogle] = useState(null);
  const { login, googleLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/app";

  useEffect(() => {
    let active = true;
    getGoogleAuthConfig()
      .then((config) => {
        if (active) setGoogle(config);
      })
      .catch(() => {
        if (active) setGoogle({ provider: "none", mock: false, clientId: null });
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(formData.email, formData.password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError("");
    try {
      const credential = await requestGoogleCredential(google);
      await googleLogin(credential);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || "Google login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-nav">
        <Logo onClick={() => navigate("/")} />
        <Button variant="quiet" onClick={() => navigate("/signup")}>Create account</Button>
      </div>
      <div className="auth-aside">
        <span className="label">WHY SUBSCRIPT</span>
        <blockquote>"Word-timed captions, styled once, exported frame-accurately."</blockquote>
        <p>SUBSCRIPT · AI captions for video editors</p>
      </div>
      <main className="auth-main">
        <div className="auth-form">
          <span className="label">WELCOME BACK</span>
          <h1>Log in to your studio.</h1>
          <p>Your projects, templates and brand kits are waiting.</p>
          {google && google.provider !== "none" ? (
            <Button variant="outline" className="wide" onClick={handleGoogleLogin} disabled={loading}>
              <span className="google-g">G</span>{" "}
              {google.mock ? "Continue with Google (local preview)" : "Continue with Google"}
            </Button>
          ) : null}
          {google && google.provider !== "none" ? <div className="or"><span>OR</span></div> : null}
          <form onSubmit={handleSubmit}>
            <label className="field">
              <span>Email address</span>
              <input
                type="email"
                placeholder="you@studio.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </label>
            <label className={`field ${error ? "has-error" : ""}`}>
              <span>Password</span>
              <input
                type="password"
                placeholder="At least 8 characters"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
              {error && <small>{error}</small>}
            </label>
            <Button className="wide" loading={loading} type="submit">
              Log in <ArrowRight size={15} />
            </Button>
          </form>
          <button className="text-link" onClick={() => navigate("/signup")}>
            New here? Create an account
          </button>
        </div>
      </main>
    </div>
  );
}
