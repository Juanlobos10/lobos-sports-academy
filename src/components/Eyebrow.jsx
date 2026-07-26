export default function Eyebrow({ children, className = "" }) {
  return (
    <p
      className={`font-mono text-xs uppercase tracking-[0.25em] text-turf-400 ${className}`}
    >
      — {children}
    </p>
  );
}
