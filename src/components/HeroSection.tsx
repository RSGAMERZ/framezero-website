const HeroSection = () => (
  <section className="relative w-full h-screen overflow-hidden">
    <div className="absolute inset-0" style={{ overflow: "hidden" }}>
      <iframe
        src="https://my.spline.design/motiontrails-OYhTGajdsEJVUrqGHMHgwIcp/"
        frameBorder="0"
        width="100%"
        height="100%"
        className="absolute w-full pointer-events-none"
        style={{ border: "none", top: 0, left: 0, height: "calc(100% + 80px)" }}
        title="Hero 3D Scene"
        allow="autoplay"
      />
      {/* Transparent overlay to block all interaction with the Spline scene */}
      <div className="absolute inset-0 z-20" style={{ pointerEvents: "auto" }} />
    </div>

    {/* Cover any remaining Spline watermark */}
    <div className="absolute bottom-0 right-0 w-48 h-12 bg-background z-40" />
  </section>
);

export default HeroSection;
