export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-medium transition focus:outline-none focus-visible:ring";

  const variants = {
    primary:
      "bg-black text-white hover:bg-gray-800 focus-visible:ring-black",
    secondary:
      "bg-white text-black border border-gray-300 hover:bg-gray-100 focus-visible:ring-gray-400",
  };

  return (
    <button
      {...props}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
