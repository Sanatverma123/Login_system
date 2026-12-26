export default function DataTable({
  children,
  className = "",
  minWidth,
  label = "Data table",
  ...props
}) {
  return (
    <table
      {...props}
      aria-label={label}
      style={{ ...props.style, ...(minWidth ? { minWidth } : {}) }}
      className={`global-table text-left ${className}`.trim()}
    >
      {children}
    </table>
  );
}
