
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { authClient } from "../config/auth-client";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const registered = location.state?.registered;
  const registeredEmail = location.state?.email || "";

  const [email, setEmail] = useState(registeredEmail);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const { error } = await authClient.signIn.email({
        email,
        password,
      });

      if (error) {
        setError(error.message || "Invalid email or password.");
        return;
      }

      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4 py-10">
      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <div className="card-body">

          <div className="text-center mb-4">
            <h1 className="text-3xl font-bold text-primary">
              Welcome Back!
            </h1>
            <p className="text-base-content/60 mt-2">
              Sign in to continue learning.
            </p>
          </div>

          {registered && (
            <div className="alert alert-success mb-3">
              <span>
                Account created successfully! Please sign in.
              </span>
            </div>
          )}

          {error && (
            <div className="alert alert-error mb-3">
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-3">

            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Email Address
              </legend>
              <input
                type="email"
                className="input input-bordered w-full"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Password
              </legend>
              <input
                type="password"
                className="input input-bordered w-full"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </fieldset>

            <button
              type="submit"
              className="btn btn-primary w-full mt-4"
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>

          </form>

          <div className="divider">OR</div>

          <p className="text-center text-sm">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="link link-primary font-semibold"
            >
              Create Account
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
