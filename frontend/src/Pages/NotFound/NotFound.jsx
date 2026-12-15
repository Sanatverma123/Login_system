
import { useNavigate } from "react-router-dom";
import { AlertTriangle, ArrowLeft, Home } from "lucide-react";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-[25px] text-center font-inherit bg-gradient-to-br from-[#f5f0ff] via-[#eee5ff] to-[#e4d9ff] text-[#1e1235]">

      <div className="w-full max-w-[550px]">

        {/* ICON */}
        <div className="flex items-center justify-center mb-[-8px]">
          <AlertTriangle
            size={35}
            className="text-[#6d28d9]"
          />
        </div>

        {/* 404 HEADING */}
        <h1 className="m-0 text-[clamp(50px,20vw,100px)] leading-none font-extrabold tracking-[-8px] text-[#6d28d9] drop-shadow-[0_0_35px_rgba(139,92,246,0.25)]">
          404
        </h1>

        {/* SUB HEADING */}
        <h2 className="mt-5 mb-3 text-[clamp(24px,5vw,36px)] font-extrabold text-[#241044]">
          Page Not Found
        </h2>

        {/* DESCRIPTION */}
        <p className="max-w-[420px] mx-auto text-[15px] leading-[1.7] text-[#625477]">
          Sorry! The page you are looking for doesn't exist
          or is currently unavailable.
        </p>

        {/* BUTTONS */}
        <div className="flex justify-center flex-wrap gap-[15px] mt-[30px] max-[480px]:flex-col">

          <button
            onClick={() => navigate(-1)}
            className="min-w-[145px] px-5 py-[13px] inline-flex items-center justify-center gap-[9px] border border-[#7c3aed] bg-gradient-to-br from-[#6d28d9] via-[#9333ea] to-[#7e22ce] text-white text-sm font-bold cursor-pointer transition-all duration-300 hover:bg-gradient-to-br hover:from-[#4c1d95] hover:to-[#7e22ce] hover:shadow-[0_8px_22px_rgba(109,40,217,0.3)] hover:-translate-y-0.5 max-[480px]:w-full"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            className="min-w-[145px] px-5 py-[13px] inline-flex items-center justify-center gap-[9px] border border-[#7c3aed] bg-gradient-to-br from-[#6d28d9] via-[#9333ea] to-[#7e22ce] text-white text-sm font-bold cursor-pointer transition-all duration-300 hover:bg-gradient-to-br hover:from-[#4c1d95] hover:to-[#7e22ce] hover:shadow-[0_8px_22px_rgba(109,40,217,0.3)] hover:-translate-y-0.5 max-[480px]:w-full"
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