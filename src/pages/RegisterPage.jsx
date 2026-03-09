import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { useAuth } from "../context/AuthContext";

function RegisterPage() {
  const { register: signup } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (values) => {
    try {
      await signup(values);
      navigate("/generate");
    } catch (error) {
      toast.error(error.response?.data?.message || "Signup failed");
    }
  };

  return (
    <section className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
      <div className="card hero-glow hidden p-7 md:block">
        <div className="relative z-10 space-y-4">
          <span className="badge-soft">Create QRify Account</span>
          <h2 className="text-4xl font-black leading-tight">Start creating secure dynamic QR codes in minutes.</h2>
          <p className="section-subtitle">Signup gives you generation, dashboard, analytics, and protected redirects.</p>
        </div>
      </div>

      <div className="card p-7 md:p-8">
        <h1 className="text-3xl font-black">Sign Up</h1>
        <p className="section-subtitle mt-1">Create your QRify workspace.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Full Name</label>
            <input className="input" placeholder="Your name" {...register("name", { required: "Name is required" })} />
            {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input
              type="email"
              className="input"
              placeholder="you@example.com"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
            />
            {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Password</label>
            <input
              type="password"
              className="input"
              placeholder="At least 6 characters"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Minimum 6 characters" },
              })}
            />
            {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>}
          </div>
          <button disabled={isSubmitting} className="btn-primary w-full">
            {isSubmitting ? "Creating..." : "Sign up"}
          </button>
        </form>

        <p className="mt-4 text-sm">
          Already have an account? <Link to="/login" className="text-emerald-300">Login</Link>
        </p>
      </div>
    </section>
  );
}

export default RegisterPage;
