import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (values) => {
    try {
      await login(values);
      navigate(location.state?.from?.pathname || "/generate");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <section className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
      <div className="card hero-glow hidden p-7 md:block">
        <div className="relative z-10 space-y-4">
          <span className="badge-soft">Welcome to QRify</span>
          <h2 className="text-4xl font-black leading-tight">Sign in to manage all your dynamic QR campaigns.</h2>
          <p className="section-subtitle">Track scans, control expiry, and secure redirects from one dashboard.</p>
        </div>
      </div>

      <div className="card p-7 md:p-8">
        <h1 className="text-3xl font-black">Login</h1>
        <p className="section-subtitle mt-1">Access your QRify workspace.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input type="email" placeholder="you@example.com" className="input" {...register("email", { required: "Email is required" })} />
            {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Password</label>
            <input type="password" placeholder="Enter password" className="input" {...register("password", { required: "Password is required" })} />
            {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>}
          </div>
          <button disabled={isSubmitting} className="btn-primary w-full">
            {isSubmitting ? "Signing in..." : "Login"}
          </button>
        </form>

        <div className="mt-4 text-sm">
          <Link to="/signup" className="text-emerald-300">Need an account? Sign up</Link>
        </div>
      </div>
    </section>
  );
}

export default LoginPage;
