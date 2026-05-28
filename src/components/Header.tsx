interface HeaderProps {
  title?: string;
  subtitle?: string;
  description?: string;
}

export default function Header({
  title = "OBD2 Live Scan Dashboard",
  subtitle = "Automotive Diagnostic Platform",
  description = "Mock OBD2 scan data today. Real adapter connection layer later.",
}: HeaderProps) {
  return (
    <header className="mb-8">
      <p className="text-sm font-medium uppercase tracking-[0.3em] text-neon-cyan drop-shadow-[0_0_8px_#00D9FF]">
        {subtitle}
      </p>

      <h1 className="mt-2 text-3xl font-bold text-white md:text-5xl">
        {title}
      </h1>

      <p className="mt-3 max-w-3xl text-synthpurple-400">
        {description}
      </p>
    </header>
  );
}
