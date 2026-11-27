/** Static decorative planes and a faint grid. Purely visual. */
export function BackgroundGeometry() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        className="absolute -top-24 -right-40 h-[38rem] w-[30rem] bg-linear-to-b from-(--geometry-plane) to-transparent"
        style={{ clipPath: "polygon(55% 0, 100% 0, 100% 100%, 0 60%)" }}
      />
      <div
        className="absolute top-[55%] -left-48 h-[34rem] w-[26rem] bg-linear-to-t from-(--geometry-plane) to-transparent"
        style={{ clipPath: "polygon(0 0, 100% 35%, 45% 100%, 0 100%)" }}
      />
      <div
        className="absolute inset-x-0 top-0 h-[44rem]"
        style={{
          backgroundImage:
            "linear-gradient(var(--geometry-grid) 1px, transparent 1px), linear-gradient(90deg, var(--geometry-grid) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 0%, black, transparent 75%)",
        }}
      />
    </div>
  );
}
