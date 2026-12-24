
import { useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  Home,
} from "lucide-react";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div
      className="flex min-h-screen w-full items-center justify-center p-[25px] text-center"
      style={{
        background: "var(--app-bg)",
        color: "var(--app-heading)",
      }}
    >
      <div className="w-full max-w-[550px]">

        {/* ICON */}
        <div className="mb-[-8px] flex items-center justify-center">
          <AlertTriangle
            size={35}
            style={{ color: "var(--primary)" }}
          />
        </div>

        {/* 404 HEADING */}
        <h1
          className="m-0 text-[clamp(50px,20vw,100px)] font-extrabold leading-none tracking-[-8px]"
          style={{
            color: "var(--primary)",
            textShadow: "0 0 35px rgba(139,92,246,0.25)",
          }}
        >
          404
        </h1>

        {/* SUB HEADING */}
        <h2
          className="mb-3 mt-5 text-[clamp(24px,5vw,36px)] font-extrabold"
          style={{ color: "var(--app-heading)" }}
        >
          Page Not Found
        </h2>

        {/* DESCRIPTION */}
        <p
          className="mx-auto max-w-[420px] text-[15px] leading-[1.7]"
          style={{ color: "var(--app-muted)" }}
        >
          Sorry! The page you are looking for doesn't exist
          or is currently unavailable.
        </p>

        {/* BUTTONS */}
        <div className="mt-[30px] flex flex-wrap justify-center gap-[15px] max-[480px]:flex-col">

          {/* GO BACK */}
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="global-btn inline-flex min-w-[145px] items-center justify-center gap-[9px] px-5 py-[13px] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-lg max-[480px]:w-full"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>

          {/* DASHBOARD */}
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="global-btn inline-flex min-w-[145px] items-center justify-center gap-[9px] px-5 py-[13px] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-lg max-[480px]:w-full"
          >
            <Home size={18} />
            Dashboard
          </button>

        </div>
      </div>
    </div>
  );
}

export default NotFound;
