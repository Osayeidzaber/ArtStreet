const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E")`;

export function GlowBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        backgroundColor: "#07090A",
        backgroundImage: `${noise}, radial-gradient(60% 50% at 15% 10%, rgba(15,90,58,0.32), transparent 70%), radial-gradient(60% 60% at 90% 95%, rgba(11,61,42,0.42), transparent 70%)`,
        transform: "translateZ(0)",
      }}
    />
  );
}
