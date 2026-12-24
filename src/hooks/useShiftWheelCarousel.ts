import { useEffect, type RefObject } from "react";
import type { CarouselApi } from "../components/ui/carousel";

// Shift + колёсико мыши листает карусель по горизонтали
export function useShiftWheelCarousel<T extends HTMLElement>(
  api: CarouselApi,
  ref: RefObject<T | null>,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !api) return;

    let delta = 0;
    let resetTimer: number | undefined;

    const handleWheel = (event: WheelEvent) => {
      if (!event.shiftKey) return;
      event.preventDefault();

      // В разных браузерах Shift+колесо приходит как deltaX или как deltaY
      const raw =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;
      // Для строчного режима (Firefox) переводим строки в пиксели
      delta += event.deltaMode === 1 ? raw * 16 : raw;

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        delta = 0;
      }, 150);

      if (delta >= 40) {
        delta = 0;
        api.scrollNext();
      } else if (delta <= -40) {
        delta = 0;
        api.scrollPrev();
      }
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", handleWheel);
      window.clearTimeout(resetTimer);
    };
  }, [api, ref]);
}
