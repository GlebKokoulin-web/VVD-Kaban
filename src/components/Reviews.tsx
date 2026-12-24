import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "./ui/carousel";
import "../styles/components/Reviews.css";
import { reviewsImages } from "../data/reviewsImages";
import { useShiftWheelCarousel } from "../hooks/useShiftWheelCarousel";

export function Reviews() {
  const [api, setApi] = useState<CarouselApi>();
  const carouselRef = useRef<HTMLDivElement>(null);

  useShiftWheelCarousel(api, carouselRef);

  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-primary mb-4">Отзывы</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Что говорят наши клиенты о выполненных работах
          </p>
        </div>

        <div ref={carouselRef}>
          <Carousel
            setApi={setApi}
            opts={{ align: "start", loop: true }}
            className="reviews-carousel"
          >
            <CarouselContent className="reviews-track">
              {reviewsImages.map((image, index) => (
                <CarouselItem key={index} className="reviews-slide">
                  <div className="reviews-card">
                    <ImageWithFallback
                      src={image.url}
                      alt={image.title}
                      className="reviews-image"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <button
              type="button"
              className="reviews-arrow reviews-arrow-prev"
              onClick={() => api?.scrollPrev()}
              aria-label="Предыдущий отзыв"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              className="reviews-arrow reviews-arrow-next"
              onClick={() => api?.scrollNext()}
              aria-label="Следующий отзыв"
            >
              <ChevronRight size={22} />
            </button>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
