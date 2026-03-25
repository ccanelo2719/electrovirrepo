"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import ProductCard, { ProductCardProps } from "./ProductCard";
import "./ProductCarousel.css";

type ProductCarouselProps = {
  products: ProductCardProps[];
  title?: string;
  seeAllHref?: string;
  /** Cuántas cards se desplazan por click. Default: visible count */
  scrollStep?: number;
};

export default function ProductCarousel({
  products,
  title,
  seeAllHref,
  scrollStep,
}: ProductCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  // Touch/drag state
  const dragStart = useRef<number | null>(null);
  const scrollAtDrag = useRef<number>(0);
  const isDragging = useRef(false);

  const syncButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    syncButtons();
    el.addEventListener("scroll", syncButtons, { passive: true });
    const ro = new ResizeObserver(syncButtons);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", syncButtons);
      ro.disconnect();
    };
  }, [syncButtons]);

  const getCardWidth = () => {
    const el = trackRef.current;
    if (!el) return 220;
    const card = el.querySelector<HTMLElement>(".ml-card");
    if (!card) return 220;
    const gap = parseInt(getComputedStyle(el).columnGap || "12", 10);
    return card.offsetWidth + gap;
  };

  const getVisibleCount = () => {
    const el = trackRef.current;
    if (!el) return 4;
    return Math.floor(el.clientWidth / getCardWidth()) || 1;
  };

  const scroll = (dir: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = scrollStep ?? getVisibleCount();
    const delta = getCardWidth() * step * (dir === "next" ? 1 : -1);
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  /* ── Touch / mouse drag ── */
  const onPointerDown = (e: React.PointerEvent) => {
    dragStart.current = e.clientX;
    scrollAtDrag.current = trackRef.current?.scrollLeft ?? 0;
    isDragging.current = false;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (dragStart.current === null) return;
    const delta = dragStart.current - e.clientX;
    if (Math.abs(delta) > 5) isDragging.current = true;
    if (trackRef.current) trackRef.current.scrollLeft = scrollAtDrag.current + delta;
  };

  const onPointerUp = () => {
    dragStart.current = null;
  };

  const onClickCapture = (e: React.MouseEvent) => {
    if (isDragging.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <section className="ml-carousel">
      {(title || seeAllHref) && (
        <div className="ml-carousel__header">
          {title && <h2 className="ml-carousel__title">{title}</h2>}
          {seeAllHref && (
            <a href={seeAllHref} className="ml-carousel__see-all">
              Ver todo
            </a>
          )}
        </div>
      )}

      <div className="ml-carousel__stage">
        {/* Prev button */}
        <button
          className={`ml-carousel__arrow ml-carousel__arrow--prev ${!canPrev ? "ml-carousel__arrow--hidden" : ""}`}
          onClick={() => scroll("prev")}
          aria-label="Anterior"
          disabled={!canPrev}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {/* Track */}
        <div
          ref={trackRef}
          className="ml-carousel__track"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onClickCapture={onClickCapture}
        >
          {products.slice(0, 10).map((product) => (
            <div key={product.id} className="ml-carousel__item">
              <ProductCard {...product} />
            </div>
          ))}
        </div>

        {/* Next button */}
        <button
          className={`ml-carousel__arrow ml-carousel__arrow--next ${!canNext ? "ml-carousel__arrow--hidden" : ""}`}
          onClick={() => scroll("next")}
          aria-label="Siguiente"
          disabled={!canNext}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </section>
  );
}
