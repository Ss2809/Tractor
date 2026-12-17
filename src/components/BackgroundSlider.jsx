function BackgroundSlider({ nextClick = 0 }) {
  const imageIndex = Math.floor(nextClick / 3) % 2;

  return (
    <div className="fixed inset-0 z-0 h-[100dvh] w-full overflow-hidden">
      <img
        src={imageIndex === 0 ? "/truck-bg.jpg" : "/tractor-bg.jpg"}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/75" />
      <div className="absolute bottom-0 left-0 right-0 h-[45%] bg-gradient-to-t from-black/70 via-red-950/15 to-transparent" />
    </div>
  );
}

export default BackgroundSlider;
