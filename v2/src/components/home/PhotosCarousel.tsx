"use client";

import Image from "next/image";
import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import type { Photo } from "@/types/content";
import styles from "./PhotosCarousel.module.css";

type PhotosCarouselProps = {
  photos: Photo[];
};

export function PhotosCarousel({ photos }: PhotosCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const pointerStart = useRef(0);
  const didDrag = useRef(false);

  const select = useCallback(
    (index: number) => {
      if (!photos.length) return;
      setActiveIndex((index + photos.length) % photos.length);
    },
    [photos.length],
  );

  const previous = useCallback(
    () => select(activeIndex - 1),
    [activeIndex, select],
  );
  const next = useCallback(
    () => select(activeIndex + 1),
    [activeIndex, select],
  );

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStart.current = event.clientX;
    didDrag.current = false;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const distance = event.clientX - pointerStart.current;
    if (Math.abs(distance) > 8) didDrag.current = true;
    setDragOffset(distance);
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const distance = event.clientX - pointerStart.current;
    setIsDragging(false);
    setDragOffset(0);

    if (Math.abs(distance) > 45) {
      if (distance < 0) next();
      else previous();
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  };

  if (!photos.length) return null;

  return (
    <div
      className={styles.carousel}
      aria-label="선택 사진 캐러셀"
      aria-roledescription="carousel"
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <div
        className={`${styles.stage} ${isDragging ? styles.dragging : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        style={{ transform: `translateX(${dragOffset}px)` }}
      >
        {photos.map((photo, index) => {
          const previousIndex =
            (activeIndex - 1 + photos.length) % photos.length;
          const nextIndex = (activeIndex + 1) % photos.length;
          const position =
            index === activeIndex
              ? styles.active
              : index === previousIndex
                ? styles.previous
                : index === nextIndex
                  ? styles.next
                  : styles.hidden;

          return (
            <button
              aria-label={`${index + 1}번째 사진 보기: ${photo.alt}`}
              aria-hidden={index !== activeIndex && index !== previousIndex && index !== nextIndex}
              className={`${styles.slide} ${position}`}
              key={photo.id}
              onClick={() => {
                if (didDrag.current) {
                  didDrag.current = false;
                  return;
                }
                select(index);
              }}
              tabIndex={index === activeIndex ? 0 : -1}
              type="button"
            >
              <Image
                src={photo.src}
                alt={index === activeIndex ? photo.alt : ""}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 767px) 88vw, (max-width: 1199px) 82vw, 72vw"
                priority={index === 0}
              />
            </button>
          );
        })}
      </div>

      <div className={styles.controls}>
        <button aria-label="이전 사진" onClick={previous} type="button">
          ←
        </button>
        <p aria-live="polite">
          {String(activeIndex + 1).padStart(2, "0")}
          <span>/</span>
          {String(photos.length).padStart(2, "0")}
        </p>
        <button aria-label="다음 사진" onClick={next} type="button">
          →
        </button>
      </div>

      <div className={styles.thumbnails} aria-label="사진 선택">
        {photos.map((photo, index) => (
          <button
            aria-label={`${index + 1}번째 사진으로 이동`}
            aria-pressed={index === activeIndex}
            className={index === activeIndex ? styles.selected : undefined}
            key={photo.id}
            onClick={() => select(index)}
            type="button"
          >
            <Image
              src={photo.src}
              alt=""
              width={photo.width}
              height={photo.height}
              sizes="56px"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
