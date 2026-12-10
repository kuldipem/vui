import { cn } from "cn";
import { ChevronLeft, ChevronRight } from "lucide-react";
import * as React from "react";

import { Watermark } from "@/components/sections/accessories/Watermark";
import { sectionGroupStyles } from "@/components/sections/types";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { PlaceholderImage } from "@/components/ui/placeholder-image";

const DEFAULT_AUTOPLAY_MS = 6000;
const PARALLAX_FACTOR = 0.08;
const MAX_PARALLAX_PERCENT = 5.5;

export interface ParallaxHeroSlide {
  readonly id: string;
  readonly title: string;
  readonly subtitle?: string | null;
  readonly description?: string | null;
  readonly imageUrl?: string | null;
  readonly imageAlt?: string | null;
}

export interface ParallaxHeroSliderProps {
  readonly slides: readonly ParallaxHeroSlide[];
  readonly autoplayMs?: number;
  readonly watermark?: string;
  readonly prevLabel?: string;
  readonly nextLabel?: string;
  readonly slideLabelPrefix?: string;
  readonly children?: React.ReactNode;
  readonly className?: string;
}

const computeParallaxOffsets = (api: CarouselApi): number[] => {
  if (!api) return [];
  const engine = api.internalEngine?.();
  const scrollProgress = api.scrollProgress();
  const scrollSnapList = api.scrollSnapList();
  const slideRegistry = engine?.slideRegistry;
  const loopPoints = engine?.options?.loop ? engine.slideLooper?.loopPoints : undefined;

  const offsets: number[] = [];

  scrollSnapList.forEach((scrollSnap, snapIndex) => {
    const slidesInSnap = slideRegistry?.[snapIndex] ?? [snapIndex];

    for (const slideIndex of slidesInSnap) {
      let diffToTarget = scrollSnap - scrollProgress;

      if (loopPoints) {
        for (const loopItem of loopPoints) {
          const target = loopItem.target();
          if (slideIndex === loopItem.index && target !== 0) {
            const sign = Math.sign(target);
            if (sign === -1) {
              diffToTarget = scrollSnap - (1 + scrollProgress);
            } else if (sign === 1) {
              diffToTarget = scrollSnap + (1 - scrollProgress);
            }
          }
        }
      }

      const rawOffset = diffToTarget * (-1 * PARALLAX_FACTOR * 100);
      offsets[slideIndex] = Math.max(
        -MAX_PARALLAX_PERCENT,
        Math.min(MAX_PARALLAX_PERCENT, rawOffset),
      );
    }
  });

  return offsets;
};

export const ParallaxHeroSlider = ({
  slides,
  autoplayMs = DEFAULT_AUTOPLAY_MS,
  watermark,
  prevLabel = "Previous slide",
  nextLabel = "Next slide",
  slideLabelPrefix = "Go to slide",
  children,
  className,
}: ParallaxHeroSliderProps) => {
  const [api, setApi] = React.useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [parallaxOffsets, setParallaxOffsets] = React.useState<number[]>([]);
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);
  const [isPaused, setIsPaused] = React.useState(false);

  const hasMultipleSlides = slides.length > 1;
  const activeIndex = selectedIndex < slides.length ? selectedIndex : 0;
  const slideIdsKey = slides.map((s) => s.id).join("\0");
  const prevSlideIdsKeyRef = React.useRef(slideIdsKey);

  React.useEffect(() => {
    if (prevSlideIdsKeyRef.current === slideIdsKey) {
      return;
    }
    prevSlideIdsKeyRef.current = slideIdsKey;
    setSelectedIndex(0);
    api?.scrollTo(0, true);
  }, [api, slideIdsKey]);

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  React.useEffect(() => {
    if (!api) return;

    const handleSelect = () => {
      setSelectedIndex(api.selectedScrollSnap());
    };

    const handleScroll = () => {
      if (prefersReducedMotion) {
        setParallaxOffsets([]);
        return;
      }
      setParallaxOffsets(computeParallaxOffsets(api));
    };

    const handleReInit = () => {
      handleSelect();
      handleScroll();
    };

    handleReInit();
    api.on("select", handleSelect);
    api.on("scroll", handleScroll);
    api.on("reInit", handleReInit);

    return () => {
      api.off("select", handleSelect);
      api.off("scroll", handleScroll);
      api.off("reInit", handleReInit);
    };
  }, [api, prefersReducedMotion]);

  React.useEffect(() => {
    if (!api || !hasMultipleSlides || autoplayMs <= 0 || prefersReducedMotion || isPaused) {
      return;
    }

    const timer = window.setInterval(() => {
      api.scrollNext();
    }, autoplayMs);

    return () => {
      window.clearInterval(timer);
    };
  }, [api, hasMultipleSlides, autoplayMs, prefersReducedMotion, isPaused]);

  if (slides.length === 0) {
    return null;
  }

  return (
    <section
      data-slot="parallax-hero-slider"
      data-variant="primary-dark"
      className={cn(
        "group/page-section relative overflow-hidden border-b border-border bg-primary-dark text-primary-dark-foreground",
        className,
      )}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      <Carousel
        setApi={setApi}
        opts={{ loop: hasMultipleSlides }}
        className="w-full"
        aria-label="Featured hero slides"
      >
        <CarouselContent className="ml-0">
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            const translateX = parallaxOffsets[index] ?? 0;
            const hasImage = Boolean(slide.imageUrl && slide.imageUrl.trim().length > 0);

            return (
              <CarouselItem
                key={slide.id}
                aria-hidden={!isActive || undefined}
                className="relative min-h-[65vh] pl-0 sm:min-h-[72vh]"
              >
                <div className="absolute inset-0 overflow-hidden">
                  <div
                    className="h-full w-full will-change-transform"
                    style={
                      prefersReducedMotion
                        ? undefined
                        : { transform: `translate3d(${translateX}%, 0, 0) scale(1.12)` }
                    }
                  >
                    {hasImage ? (
                      <img
                        src={slide.imageUrl ?? undefined}
                        alt={slide.imageAlt ?? slide.title}
                        className="h-full w-full object-cover"
                        loading={index === 0 ? "eager" : "lazy"}
                      />
                    ) : (
                      <PlaceholderImage
                        text={slide.title}
                        eyebrow={slide.subtitle ?? undefined}
                        variant="primary"
                        pattern="grid"
                        border={false}
                        decorative
                        className="h-full w-full text-primary-dark-foreground"
                      />
                    )}
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-dark/95 via-primary-dark/70 to-primary-dark/35"
                />

                <div className="relative z-20 mx-auto flex min-h-[65vh] w-full max-w-7xl flex-col justify-end px-4 pt-20 pb-12 sm:min-h-[72vh] sm:px-6 sm:pb-14 lg:px-8">
                  <div className="max-w-3xl space-y-4">
                    {slide.subtitle ? (
                      <p
                        className={cn(
                          "font-mono text-xs font-semibold tracking-[0.18em] uppercase",
                          sectionGroupStyles.accentText,
                        )}
                      >
                        {slide.subtitle}
                      </p>
                    ) : null}

                    {isActive ? (
                      <h1
                        className={cn(
                          "font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl",
                          sectionGroupStyles.primaryText,
                        )}
                      >
                        {slide.title}
                      </h1>
                    ) : (
                      <p
                        aria-hidden="true"
                        className={cn(
                          "font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl",
                          sectionGroupStyles.primaryText,
                        )}
                      >
                        {slide.title}
                      </p>
                    )}

                    {slide.description ? (
                      <p
                        className={cn(
                          "max-w-2xl text-base leading-relaxed sm:text-lg",
                          sectionGroupStyles.mutedText,
                        )}
                      >
                        {slide.description}
                      </p>
                    ) : null}
                  </div>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>

        {hasMultipleSlides ? (
          <div className="pointer-events-none absolute inset-x-0 top-6 z-20 mx-auto flex w-full max-w-7xl items-center justify-end gap-2 px-4 sm:px-6 lg:px-8">
            <div className="pointer-events-auto flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => api?.scrollPrev()}
                aria-label={prevLabel}
                className={cn(
                  "cursor-pointer bg-primary-dark/70 backdrop-blur-xs",
                  sectionGroupStyles.buttonOutline,
                  sectionGroupStyles.buttonFocusRing,
                )}
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => api?.scrollNext()}
                aria-label={nextLabel}
                className={cn(
                  "cursor-pointer bg-primary-dark/70 backdrop-blur-xs",
                  sectionGroupStyles.buttonOutline,
                  sectionGroupStyles.buttonFocusRing,
                )}
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        ) : null}
      </Carousel>

      {watermark ? <Watermark className="z-10">{watermark}</Watermark> : null}

      {children || hasMultipleSlides ? (
        <div className="relative z-20 border-t border-current/15 bg-primary-dark/95">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
            {hasMultipleSlides ? (
              <div className="flex items-center gap-2" role="group" aria-label="Slide pagination">
                {slides.map((slide, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => api?.scrollTo(index)}
                      aria-label={`${slideLabelPrefix} ${index + 1}`}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "inline-flex min-h-6 min-w-6 cursor-pointer items-center justify-center rounded-full focus-visible:ring-2 focus-visible:outline-none",
                        sectionGroupStyles.focusRing,
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-2 rounded-full transition-all",
                          isActive ? "w-8 bg-current" : "w-2 bg-current/35 hover:bg-current/60",
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            ) : null}
            {children}
          </div>
        </div>
      ) : null}
    </section>
  );
};
