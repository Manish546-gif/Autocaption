import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useAuth } from "../lib/auth.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Logo } from "../components/ui/Logo.jsx";
import { getGoogleAuthConfig, requestGoogleCredential } from "../lib/google.js";

export default function Signup() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", password: "", referralCode: "" });
  const [google, setGoogle] = useState(null);
  const { signup, googleLogin } = useAuth();
  const navigate = useNavigate();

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
      await signup(formData.name, formData.email, formData.password, formData.referralCode || undefined);
      navigate("/app", { replace: true });
    } catch (err) {
      setError(err.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setLoading(true);
    setError("");
    try {
      const credential = await requestGoogleCredential(google);
      await googleLogin(credential);
      navigate("/app", { replace: true });
    } catch (err) {
      setError(err.message || "Google signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-nav">
        <Logo onClick={() => navigate("/")} />
        <Button variant="quiet" onClick={() => navigate("/login")}>Log in</Button>
      </div>
      <div className="auth-aside">
        <span className="label">WHY SUBSCRIPT</span>
        <blockquote>"Word-timed captions, styled once, exported frame-accurately."</blockquote>
        <p>SUBSCRIPT · AI captions for video editors</p>
      </div>
      <main className="auth-main">
        <div className="auth-form">
          <span className="label">START YOUR FIRST CUT</span>
          <h1>Create your studio.</h1>
          <p>20 minutes included. No card required.</p>
          {google && google.provider !== "none" ? (
            <Button variant="outline" className="wide" onClick={handleGoogleSignup} disabled={loading}>
              <span className="google-g">G</span>{" "}
              {google.mock ? "Continue with Google (local preview)" : "Continue with Google"}
            </Button>
          ) : null}
          {google && google.provider !== "none" ? <div className="or"><span>OR</span></div> : null}
          <form onSubmit={handleSubmit}>
            <label className="field">
              <span>Your name</span>
              <input
                type="text"
                placeholder="Arjun Malhotra"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </label>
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
            <label className="field">
              <span>Referral code <small>OPTIONAL</small></span>
              <input
                type="text"
                placeholder="FRIEND123"
                value={formData.referralCode}
                onChange={(e) => setFormData({ ...formData, referralCode: e.target.value })}
              />
            </label>
            <label className="check-row">
              <input type="checkbox" required /> I agree to the Terms and Privacy Policy.
            </label>
            <Button className="wide" loading={loading} type="submit">
              Create account <ArrowRight size={15} />
            </Button>
          </form>
          <button className="text-link" onClick={() => navigate("/login")}>
            Already have an account? Log in
          </button>
        </div>
      </main>
    </div>
  );
}
