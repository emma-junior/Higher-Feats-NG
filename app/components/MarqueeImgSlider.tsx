"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

interface MarqueeImagesProps {
  eventImages: string[];
}

const MarqueeImgSlider = ({ eventImages }: MarqueeImagesProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const wrapper = wrapperRef.current;

      if (!container || !wrapper || !eventImages.length) return;

      // Clone the images for an infinite marquee
      const clones = container.cloneNode(true) as HTMLElement;
      container.appendChild(clones);

      let scrollAmount = 0;
      let isPaused = false;
      let animationFrameId: number;

      const marqueeScroll = () => {
        if (!isPaused) {
          scrollAmount += 1;

          container.style.transform = `translateX(-${scrollAmount}px)`;

          // Reset after the original content has scrolled away
          if (scrollAmount >= container.scrollWidth / 2) {
            scrollAmount = 0;
          }
        }

        animationFrameId = requestAnimationFrame(marqueeScroll);
      };

      const handleMouseEnter = () => {
        isPaused = true;
      };

      const handleMouseLeave = () => {
        isPaused = false;
      };

      wrapper.addEventListener("mouseenter", handleMouseEnter);
      wrapper.addEventListener("mouseleave", handleMouseLeave);

      marqueeScroll();

      // Cleanup
      return () => {
        cancelAnimationFrame(animationFrameId);

        wrapper.removeEventListener("mouseenter", handleMouseEnter);
        wrapper.removeEventListener("mouseleave", handleMouseLeave);

        clones.remove();
        container.style.transform = "";
      };
    },
    { scope: wrapperRef, dependencies: [eventImages] },
  );

  return (
    <div ref={wrapperRef} className="marquee-wrapper overflow-hidden">
      <div ref={containerRef} className="marquee-inner flex w-max">
        {eventImages.map((pic, index) => (
          <div
            key={`${pic}-${index}`}
            className={`ratio ratio-1x1 w-[320px] md:w-[450px] shrink-0 ${
              index % 2 === 0
                ? "h-[350px] md:h-[400px]"
                : "h-[420px] md:h-[470px]"
            }`}
          >
            <img
              className="w-full h-full object-cover"
              src={pic}
              alt={`Event image ${index + 1}`}
              loading={index < 3 ? "eager" : "lazy"}
              decoding="async"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarqueeImgSlider;
