
function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  disabled = false,
  onClick,
  className = "",
}) {
 const baseStyles =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-none transition-all duration-300 focus:outline-none focus:ring-4 active:scale-[0.98]";
  
const variants = {
 primary:
  "bg-gradient-to-r from-indigo-700 via-violet-700 to-purple-900 text-white hover:from-indigo-800 hover:via-violet-800 hover:to-purple-950 shadow-lg shadow-violet-200",

  secondary:
    "bg-[#D9F8EC] text-[#176B57] hover:bg-[#C5F0DF] focus:ring-emerald-100",

  outline:
    "border-2 border-[#078F78] text-[#078F78] hover:bg-[#E5F8F0] focus:ring-emerald-100",

  danger:
    "bg-[#DC3545] text-white hover:bg-[#BD2535] focus:ring-red-100",

  success:
    "bg-[#078F78] text-white hover:bg-[#067A68] focus:ring-emerald-100",
};


  const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        ${baseStyles}
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${fullWidth ? "w-full" : ""}
        ${disabled || loading ? "opacity-60 cursor-not-allowed" : ""}
        ${className}
      `}
    >
      {loading ? (
        <>
          <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          Please wait...
        </>
      ) : (
        children
      )}
    </button>
  );
}

export default Button;
