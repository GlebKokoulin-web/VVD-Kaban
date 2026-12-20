import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "./ui/carousel";
import "../styles/components/Gallery.css";
import { galleryImages, type GalleryImage } from "../data/galleryImages";

export function Gallery() {
  const [api, setApi] = useState<CarouselApi>();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  // Shift + колёсико мыши листает карусель по горизонтали
  useEffect(() => {
    const el = carouselRef.current;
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
  }, [api]);

  // 3 ряда: группируем фото по 3 в колонку, колонки листаются каруселью
  const columns = [];
  for (let i = 0; i < galleryImages.length; i += 3) {
    columns.push(galleryImages.slice(i, i + 3));
  }

  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-primary mb-4">
            Наши работы
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Примеры выполненных проектов по ремонту и изготовлению отвалов
          </p>
        </div>

        <div ref={carouselRef}>
          <Carousel
            setApi={setApi}
            opts={{ align: "start", loop: true }}
            className="gallery-carousel"
          >
            <CarouselContent className="gallery-track">
              {columns.map((column, columnIndex) => (
                <CarouselItem key={columnIndex} className="gallery-slide">
                  <div className="gallery-column">
                    {column.map((image, index) => (
                      <div
                        key={index}
                        className="gallery-card relative group overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 aspect-video"
                        onClick={() => setSelectedImage(image)}
                      >
                        <ImageWithFallback
                          src={image.url}
                          alt={image.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="gallery-overlay absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex">
                          <div className="p-6">
                            <h3 className="text-white text-lg font-medium">
                            </h3>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <button
              type="button"
              className="gallery-arrow gallery-arrow-prev"
              onClick={() => api?.scrollPrev()}
              aria-label="Предыдущее фото"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              className="gallery-arrow gallery-arrow-next"
              onClick={() => api?.scrollNext()}
              aria-label="Следующее фото"
            >
              <ChevronRight size={22} />
            </button>
          </Carousel>
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-0 right-0 z-10 text-white text-2xl hover:text-gray-300 transition-colors bg-black/50 rounded-full w-10 h-10 flex items-center justify-center"
              onClick={() => setSelectedImage(null)}
              aria-label="Закрыть"
            >
              ✕
            </button>
            <img
              src={selectedImage.url}
              alt={selectedImage.title}
              className="object-contain rounded-xl shadow-2xl mx-auto"
              style={{ maxHeight: "calc(100vh - 6rem)" }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
