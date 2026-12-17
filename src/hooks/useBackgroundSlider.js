import { useEffect, useRef, useState } from "react";

function useBackgroundSlider() {
  const [imageIndex, setImageIndex] = useState(0);
  const nextCountRef = useRef(0);

  const handleNextClick = () => {
    nextCountRef.current += 1;
    if (nextCountRef.current >= 3) {
      nextCountRef.current = 0;
      setImageIndex((prevImage) => (prevImage === 0 ? 1 : 0));
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setImageIndex((prevImage) => (prevImage === 0 ? 1 : 0));
    }, 5 * 60 * 1000);

    return () => clearInterval(timer);
  }, []);

  const backgroundImage =
    imageIndex === 0 ? "/truck-bg.jpg" : "/tractor-bg.jpg";

  return {
    backgroundImage,
    handleNextClick,
  };
}

export default useBackgroundSlider;
