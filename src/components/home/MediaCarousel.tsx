"use client";

import Image from "next/image";
import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type UIEvent,
} from "react";

import type { MediaItem } from "@/types/content";

import styles from "./MediaCarousel.module.css";

const thumbnailFallback = (url: string) =>
  url.replace("maxresdefault.jpg", "hqdefault.jpg");

type MediaThumbnailProps = {
  item: MediaItem;
  priority?: boolean;
};

function MediaThumbnail({
  item,
  priority = false,
}: MediaThumbnailProps) {
  const [src, setSrc] = useState(item.thumbnail);

  return (
    <Image
      src={src}
      alt={`${item.title} 썸네일`}
      width={1280}
      height={720}
      loading={priority ? "eager" : "lazy"}
      priority={priority}
      onError={() => {
        const fallback = thumbnailFallback(item.thumbnail);

        if (src !== fallback) {
          setSrc(fallback);
        }
      }}
      sizes="(max-width: 767px) 86vw, (max-width: 1199px) 50vw, 33vw"
    />
  );
}

export function MediaCarousel({ items }: { items: MediaItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pointerStart = useRef({
    x: 0,
    scrollLeft: 0,
  });
  const dragging = useRef(false);
  const didDrag = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;

      if (!track || !items.length) {
        return;
      }

      const nextIndex = Math.max(
        0,
        Math.min(index, items.length - 1),
      );

      const card = track.children[nextIndex] as HTMLElement | undefined;

      if (!card) {
        return;
      }

      track.scrollTo({
        left: card.offsetLeft - track.offsetLeft,
        behavior: "smooth",
      });

      setActiveIndex(nextIndex);
    },
    [items.length],
  );

  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    const track = event.currentTarget;
    const cards = Array.from(track.children) as HTMLElement[];

    if (!cards.length) {
      return;
    }

    const target = track.scrollLeft + track.clientWidth / 2;

    let closest = 0;
    let distance = Number.POSITIVE_INFINITY;

    cards.forEach((card, index) => {
      const center = card.offsetLeft + card.offsetWidth / 2;
      const nextDistance = Math.abs(center - target);

      if (nextDistance < distance) {
        closest = index;
        distance = nextDistance;
      }
    });

    setActiveIndex(closest);
  };

  const handlePointerDown = (
    event: PointerEvent<HTMLDivElement>,
  ) => {
    const track = event.currentTarget;

    pointerStart.current = {
      x: event.clientX,
      scrollLeft: track.scrollLeft,
    };

    dragging.current = true;
    didDrag.current = false;
  };

  const handlePointerMove = (
    event: PointerEvent<HTMLDivElement>,
  ) => {
    if (!dragging.current) {
      return;
    }

    const distance = event.clientX - pointerStart.current.x;

    if (Math.abs(distance) > 6) {
      didDrag.current = true;
    }

    event.currentTarget.scrollLeft =
      pointerStart.current.scrollLeft - distance;
  };

  const handlePointerEnd = () => {
    dragging.current = false;
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLDivElement>,
  ) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToIndex(activeIndex - 1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollToIndex(activeIndex + 1);
    }
  };

  return (
    <div className={styles.carousel}>
      <div
        aria-label="미디어 콘텐츠 캐러셀"
        aria-roledescription="carousel"
        className={styles.track}
        onClickCapture={(event) => {
          if (didDrag.current) {
            event.preventDefault();
            event.stopPropagation();
          }

          didDrag.current = false;
        }}
        onKeyDown={handleKeyDown}
        onPointerCancel={handlePointerEnd}
        onPointerDown={handlePointerDown}
        onPointerLeave={handlePointerEnd}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onScroll={handleScroll}
        ref={trackRef}
        tabIndex={0}
      >
        {items.map((item, index) => (
          <a
            className={styles.card}
            href={item.url}
            key={item.id}
            rel="noopener noreferrer"
            target="_blank"
          >
            <div className={styles.thumbnail}>
              <MediaThumbnail
                item={item}
                priority={index === 0}
              />

              <span
                className={styles.play}
                aria-hidden="true"
              >
                ▶
              </span>
            </div>

            <div className={styles.copy}>
              <p>
                {item.source} <span>/</span> {item.type}
              </p>

              <div>
                <h3>{item.title}</h3>
                <span aria-hidden="true">↗</span>
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className={styles.controls}>
        <div>
          <button
            aria-label="이전 미디어 보기"
            disabled={activeIndex === 0}
            onClick={() => scrollToIndex(activeIndex - 1)}
            type="button"
          >
            ←
          </button>

          <button
            aria-label="다음 미디어 보기"
            disabled={activeIndex === items.length - 1}
            onClick={() => scrollToIndex(activeIndex + 1)}
            type="button"
          >
            →
          </button>
        </div>

        <p aria-live="polite">
          {String(activeIndex + 1).padStart(2, "0")}
          <span>/</span>
          {String(items.length).padStart(2, "0")}
        </p>
      </div>
    </div>
  );
}