import React, { useEffect, useRef, useState, useLayoutEffect } from "react";

type Props = {
  children: React.ReactNode;
  interval?: number; // ms
  className?: string;
};

export default function Carousel({
  children,
  interval = 8000,
  className,
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(1);
  const currentIndexRef = useRef<number>(1);
  const isTransitioningRef = useRef(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);

  const slides = React.Children.toArray(children).filter(Boolean);
  if (slides.length === 0) return null;

  // we'll render only real slides and clone first/last in DOM to create loop

  const getSlideWidth = () => {
    if (!trackRef.current) return 0;
    const firstChild = trackRef.current.children[0] as HTMLElement | undefined;
    return firstChild ? firstChild.getBoundingClientRect().width : 0;
  };

  const goTo = (i: number, smooth = true) => {
    if (!trackRef.current) return;
    if (isTransitioningRef.current && smooth) return;
    const w = getSlideWidth();
    trackRef.current.style.transition = smooth
      ? "transform .5s ease-in-out"
      : "none";
    trackRef.current.style.transform = `translateX(-${w * i}px)`;
    setCurrentIndex(i);
    currentIndexRef.current = i;
    isTransitioningRef.current = smooth;
  };
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // clone first and last DOM nodes to create infinite loop
    let slidesDOM = Array.from(track.children);
    if (slidesDOM.length === 0) return;
    const firstClone = slidesDOM[0].cloneNode(true) as Element;
    const lastClone = slidesDOM[slidesDOM.length - 1].cloneNode(
      true
    ) as Element;
    track.append(firstClone);
    track.prepend(lastClone);
    slidesDOM = Array.from(track.children);

    const onTransitionEnd = () => {
      const children = Array.from(track.children);
      const idx = currentIndexRef.current;
      const active = children[idx] as Element | undefined;
      if (!active) return;
      if (active === firstClone) {
        // jumped to firstClone -> go to real first
        goTo(1, false);
      } else if (active === lastClone) {
        // jumped to lastClone -> go to real last
        goTo(children.length - 2, false);
      }
      isTransitioningRef.current = false;
    };

    track.addEventListener("transitionend", onTransitionEnd);
    // initial position (no transition)
    goTo(1, false);
    const onResize = () => goTo(currentIndexRef.current, false);
    window.addEventListener("resize", onResize);
    return () => {
      track.removeEventListener("transitionend", onTransitionEnd);
      window.removeEventListener("resize", onResize);
      // remove clones if component unmounts
      try {
        if (track.contains(firstClone)) track.removeChild(firstClone);
        if (track.contains(lastClone)) track.removeChild(lastClone);
      } catch {
        /* ignore */
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // autoplay using RAF loop similar to original
  useEffect(() => {
    let lastTime = 0;
    const intervalMs = interval;
    const loop = (t: number) => {
      if (!lastTime) lastTime = t;
      if (
        t - lastTime >= intervalMs &&
        !isDraggingRef.current &&
        !isTransitioningRef.current
      ) {
        goTo(currentIndexRef.current + 1);
        lastTime = t;
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [interval]);

  // pointer / touch handlers
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onTouchStart = (e: TouchEvent) => {
      startXRef.current = e.touches[0].clientX;
      isDraggingRef.current = true;
    };
    const onTouchEnd = (e: TouchEvent) => {
      const deltaX = e.changedTouches[0].clientX - startXRef.current;
      isDraggingRef.current = false;
      if (Math.abs(deltaX) > 50)
        goTo(currentIndexRef.current + (deltaX < 0 ? 1 : -1));
    };

    let mouseDown = false;
    const onMouseDown = (e: MouseEvent) => {
      mouseDown = true;
      startXRef.current = e.clientX;
      isDraggingRef.current = true;
      e.preventDefault();
    };
    const onMouseUp = (e: MouseEvent) => {
      if (!mouseDown) return;
      mouseDown = false;
      const deltaX = e.clientX - startXRef.current;
      isDraggingRef.current = false;
      if (Math.abs(deltaX) > 50)
        goTo(currentIndexRef.current + (deltaX < 0 ? 1 : -1));
    };

    track.addEventListener("touchstart", onTouchStart, { passive: true });
    track.addEventListener("touchend", onTouchEnd, { passive: true });
    track.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mouseup", onMouseUp);

    return () => {
      track.removeEventListener("touchstart", onTouchStart);
      track.removeEventListener("touchend", onTouchEnd);
      track.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseup", onMouseUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex]);

  const realIndex = (() => {
    const n = slides.length;
    let idx = currentIndex - 1;
    if (idx < 0) idx = ((idx % n) + n) % n;
    else idx = idx % n;
    return idx;
  })();

  return (
    <div
      className={`relative px-0 sm:px-5 lg:px-0 max-w-screen md:max-w-[600px] w-full mt-0 lg:mt-10 ${
        className || ""
      }`}
    >
      <div className="overflow-hidden w-full h-auto" ref={containerRef}>
        <div
          ref={trackRef}
          className="flex transition-transform duration-500 ease-in-out slide-track h-full min-h-[400px] select-none py-4"
          onDragStart={(e) => e.preventDefault()}
          style={{ userSelect: "none" }}
        >
          {slides.map((slide, i) => (
            <div
              className="flex-shrink-0 w-full px-2 md:px-[10px] h-[400px] relative"
              key={i}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>
      <div className="flex gap-4 justify-center mt-4 slide-indicators">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`w-2 h-2 rounded-full ${
              i === realIndex ? "bg-secondary" : "bg-[#D9D9D9]"
            } cursor-pointer`}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => goTo(i + 1)}
          />
        ))}
      </div>
    </div>
  );
}
