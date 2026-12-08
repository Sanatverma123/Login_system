
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Button from "../../components/Button";

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  if (!formData.email || !formData.password) {
    alert("Please enter email and password");
    return;
  }

  // Open Dashboard
  navigate("/dashboard");
};

  return (
    <div className="min-h-screen bg-[#E4D9FF] flex items-center justify-center p-3 sm:p-5 lg:p-8">

      {/* MAIN CARD */}
      <div className="w-full max-w-6xl min-h-0 lg:min-h-[580px] bg-white shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="relative hidden lg:flex flex-col justify-center overflow-hidden bg-gradient-to-br from-indigo-700 via-violet-700 to-purple-900 p-8 xl:p-12 text-white">

          {/* Background Decoration */}
          <div className="absolute -top-28 -right-24 w-96 h-96 rounded-full border-[45px] border-white/10" />

          <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-purple-400/20 blur-3xl" />

          <div className="relative z-10 max-w-md">

            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 rounded-full px-4 py-2 text-sm mb-9">
              <Sparkles size={16} />
              Welcome to your workspace
            </div>

            <h1 className="text-4xl xl:text-5xl font-bold leading-tight mb-6">
              Start Your Journey
            </h1>

            <p className="text-purple-100 text-base xl:text-lg leading-8">
              Access your account, manage your profile and enjoy a secure
              experience.
            </p>

            <div className="mt-10 flex items-center gap-3">

              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full bg-amber-300 border-2 border-purple-700" />
                <div className="w-10 h-10 rounded-full bg-pink-300 border-2 border-purple-700" />
                <div className="w-10 h-10 rounded-full bg-cyan-300 border-2 border-purple-700" />
              </div>

              <p className="text-sm text-purple-100">
                Secure and simple account access
              </p>

            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center px-5 py-8 sm:px-10 sm:py-10 lg:px-8 xl:px-14 lg:py-10">

          <div className="w-full max-w-md">

            {/* MOBILE LOGO */}
            <div className="flex items-center gap-3 mb-8 lg:hidden">

              <div className="w-10 h-10 bg-indigo-600 text-white flex items-center justify-center">
                <ShieldCheck size={23} />
              </div>

              <span className="text-xl sm:text-2xl font-bold text-slate-900">
                LoginSystem
              </span>

            </div>

            {/* HEADING */}
            <div className="mb-7 sm:mb-9">

              <p className="text-indigo-600 font-semibold text-xs sm:text-sm mb-3">
                WELCOME BACK
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
                Sign in
              </h2>

              <p className="text-sm sm:text-base text-slate-500">
                Welcome back! Please enter your details.
              </p>

            </div>

            {/* LOGIN FORM */}
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">

              {/* EMAIL */}
              <div>

                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email address
                </label>

                <div className="relative">

                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full h-12 sm:h-14 pl-12 pr-4 border border-slate-200 bg-slate-50 text-sm sm:text-base text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100 focus:bg-white"
                  />

                </div>
              </div>

              {/* PASSWORD */}
              <div>

                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>

                <div className="relative">

                  <Lock
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full h-12 sm:h-14 pl-12 pr-12 border border-slate-200 bg-slate-50 text-sm sm:text-base text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100 focus:bg-white"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-violet-600 transition"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>

                </div>
              </div>

              {/* REMEMBER & FORGOT */}
              <div className="flex flex-wrap items-center justify-between gap-3">

                <label className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 cursor-pointer">

                  <input
                    type="checkbox"
                    name="remember"
                    checked={formData.remember}
                    onChange={handleChange}
                    className="w-4 h-4 accent-violet-700"
                  />

                  Remember me
                </label>


              </div>

              {/* LOGIN BUTTON */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                className="h-12 sm:h-14 rounded-none"
              >
                LOG IN
              </Button>

            </form>


            {/* SECURITY TEXT */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-8 sm:mt-10 text-xs text-slate-400">

              <ShieldCheck size={15} />
              Your information is protected and secure.

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
