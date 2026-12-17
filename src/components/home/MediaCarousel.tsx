"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type UIEvent,
} from "react";

import type { MediaItem } from "@/types/content";

import Arrow from "@/app/Arrow";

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
      src={src} draggable={false}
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
      sizes="(max-width: 767px) 86vw, (max-width: 1199px) 54vw, 50vw"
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

  const [edges, setEdges] = useState({start:true, end:items.length < 2});

  function sync(track: HTMLDivElement) {
    setEdges({start:track.scrollLeft < 2, end:track.scrollLeft + track.clientWidth >= track.scrollWidth - 2});
  }

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(() => sync(track));
    observer.observe(track);
    sync(track);
    return () => observer.disconnect();
  }, [items.length]);

  function move(direction:number) {
    const track=trackRef.current;
    if (!track) return;
    const [first,second]=Array.from(track.children) as HTMLElement[];
    if (!second) return;
    track.scrollBy({left: direction*(second.offsetLeft-first.offsetLeft),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
  }

  function handleScroll(event:UIEvent<HTMLDivElement>) { sync(event.currentTarget); }

  const handlePointerDown = (
    event: PointerEvent<HTMLDivElement>,
  ) => {
    const track = event.currentTarget;

    didDrag.current = false;
    if (event.pointerType !== "mouse") return;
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
      move(-1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
  };

  return (
    <>
      <div className="mediaTop">
        <h2 id="media-title">Media</h2>
        {items.length > 1 && <div className="mediaArrows">
          <button type="button" aria-label="이전 미디어 보기" disabled={edges.start} onClick={()=>move(-1)}><Arrow back/></button>
          <button type="button" aria-label="다음 미디어 보기" disabled={edges.end} onClick={()=>move(1)}><Arrow/></button>
        </div>}
      </div>
      <div
        aria-label="미디어 콘텐츠 캐러셀"
        aria-roledescription="carousel"
        className="mediaGrid"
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
            className="mediaCard" draggable={false}
            href={item.url}
            key={item.id}
            rel="noopener noreferrer"
            target="_blank"
          >
            <div className="cover">
              <MediaThumbnail
                item={item}
                priority={index === 0}
              />

              <span aria-hidden="true">
                {item.type === "YouTube" || item.type === "TV" ?
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M4 1.5v13L15 8Z"/></svg> : <Arrow/>}
              </span>
            </div>
            <div className="caption">
              <small>{item.source}</small>
              <strong>{item.title}</strong>
              <small>{item.type}{item.publishedAt && <>　/　<time dateTime={item.publishedAt}>{item.publishedAt.slice(0,10).replaceAll("-",".")}</time></>}</small>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
