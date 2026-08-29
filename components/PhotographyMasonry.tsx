"use client";

import { Masonry } from "antd";
import { createPortal } from "react-dom";
import {
  CompressOutlined,
  LeftOutlined,
  RightOutlined,
  RotateLeftOutlined,
  RotateRightOutlined,
  SwapOutlined,
  ZoomInOutlined,
  ZoomOutOutlined,
} from "@ant-design/icons";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type WheelEvent as ReactWheelEvent } from "react";
import type { StudioContent } from "@/lib/studioTypes";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type Photo = {
  key: number;
  src: string;
  ratio: number;
  alt: string;
  description: string;
  date: string;
  location: string;
  focus: string;
};

const photos: Photo[] = [];

const initialCount = 16;
const batchSize = 12;

function EmptyPhotography() {
  return (
    <div className="photography-empty">
      <div className="loading-orbit" aria-hidden="true">
        {["outer", "middle", "inner"].map((ring) => (
          <span className={`loading-ring loading-ring-${ring}`} key={ring}>
            {Array.from({ length: 8 }, (_, index) => (
              <i key={index} style={{ "--dot-index": index } as CSSProperties} />
            ))}
          </span>
        ))}
        <span className="loading-avatar-wrap">
          <img src={`${basePath}/character-head-transparent.png`} alt="" className="loading-avatar" />
        </span>
      </div>
      <p>暂无照片</p>
    </div>
  );
}

function formatPhotoDate(value: string) {
  return value.includes("T") ? value.replace("T", " ").replaceAll("-", ".") : value;
}

function PhotoLightbox({ photos, index, onClose, onChange }: { photos: Photo[]; index: number; onClose: () => void; onChange: (index: number) => void }) {
  const photo = photos[index];
  const stageRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [rotate, setRotate] = useState(0);
  const [flipX, setFlipX] = useState(false);
  const [flipY, setFlipY] = useState(false);
  const dragRef = useRef({ active: false, x: 0, y: 0, originX: 0, originY: 0, maxX: 0, maxY: 0 });
  const pointersRef = useRef(new Map<number, { x: number; y: number }>());
  const pinchRef = useRef<{ distance: number; zoom: number } | null>(null);

  useEffect(() => {
    setZoom(1); setPan({ x: 0, y: 0 }); setRotate(0); setFlipX(false); setFlipY(false);
  }, [index]);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onChange((index - 1 + photos.length) % photos.length);
      if (event.key === "ArrowRight") onChange((index + 1) % photos.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, onChange, onClose]);

  const changeZoom = (next: number) => { setZoom(Math.max(1, Math.min(4, next))); setPan({ x: 0, y: 0 }); };
  const resetTransform = () => { setZoom(1); setPan({ x: 0, y: 0 }); setRotate(0); setFlipX(false); setFlipY(false); };
  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    event.currentTarget.setPointerCapture(event.pointerId);
    if (pointersRef.current.size === 2) {
      const [first, second] = Array.from(pointersRef.current.values());
      pinchRef.current = { distance: Math.hypot(second.x - first.x, second.y - first.y), zoom };
      dragRef.current.active = false;
      return;
    }
    if (zoom <= 1 || event.button !== 0 || !imageRef.current || !stageRef.current) return;
    event.preventDefault();
    const stage = stageRef.current.getBoundingClientRect();
    const image = imageRef.current.getBoundingClientRect();
    dragRef.current = {
      active: true, x: event.clientX, y: event.clientY, originX: pan.x, originY: pan.y,
      maxX: Math.max(0, (image.width - stage.width) / 2),
      maxY: Math.max(0, (image.height - stage.height) / 2),
    };
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (pointersRef.current.has(event.pointerId)) {
      pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    }
    if (pointersRef.current.size === 2 && pinchRef.current) {
      event.preventDefault();
      const [first, second] = Array.from(pointersRef.current.values());
      const distance = Math.hypot(second.x - first.x, second.y - first.y);
      const nextZoom = Math.max(1, Math.min(4, pinchRef.current.zoom * distance / Math.max(1, pinchRef.current.distance)));
      setZoom(nextZoom);
      if (nextZoom <= 1) setPan({ x: 0, y: 0 });
      return;
    }
    const drag = dragRef.current;
    if (!drag.active) return;
    const clamp = (value: number, max: number) => Math.max(-max, Math.min(max, value));
    setPan({ x: clamp(drag.originX + event.clientX - drag.x, drag.maxX), y: clamp(drag.originY + event.clientY - drag.y, drag.maxY) });
  };
  const stopDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(event.pointerId);
    if (pointersRef.current.size < 2) pinchRef.current = null;
    dragRef.current.active = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };

  const onWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    const intensity = event.ctrlKey ? 0.012 : 0.0028;
    const delta = Math.max(-0.45, Math.min(0.45, -event.deltaY * intensity));
    setZoom((current) => {
      const next = Math.max(1, Math.min(4, current + delta));
      if (next <= 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  return createPortal(
    <div className="photo-lightbox" role="dialog" aria-modal="true" aria-label={photo.alt}>
      <div className="photo-lightbox-mask" />
      <button className="photo-lightbox-close" type="button" onClick={onClose} aria-label="关闭预览">×</button>
      <div className="photo-lightbox-layout">
        <div ref={stageRef} className={`photo-lightbox-stage ${zoom > 1 ? "can-drag" : ""}`}
          onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={stopDrag} onPointerCancel={stopDrag}
          onWheel={onWheel}>
          <img ref={imageRef} src={`${photo.src}?w=2400&auto=format&fit=max&q=90`} alt={photo.alt}
            draggable={false} style={{ transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom}) rotate(${rotate}deg) scaleX(${flipX ? -1 : 1}) scaleY(${flipY ? -1 : 1})` }} />
        </div>
        <aside className="photo-lightbox-info">
          <h3>{photo.alt}</h3><p>{photo.description || "暂无"}</p>
          <div><span>{formatPhotoDate(photo.date)}</span><span>{photo.location}</span></div>
        </aside>
      </div>
      <div className="photo-lightbox-toolbar">
        <button type="button" onClick={() => onChange((index - 1 + photos.length) % photos.length)} aria-label="上一张" title="上一张"><LeftOutlined /></button>
        <span />
        <button type="button" onClick={() => setFlipY((value) => !value)} aria-label="垂直翻转" title="垂直翻转"><SwapOutlined rotate={90} /></button>
        <button type="button" onClick={() => setFlipX((value) => !value)} aria-label="水平翻转" title="水平翻转"><SwapOutlined /></button>
        <button type="button" onClick={() => setRotate((value) => value - 90)} aria-label="向左旋转" title="向左旋转"><RotateLeftOutlined /></button>
        <button type="button" onClick={() => setRotate((value) => value + 90)} aria-label="向右旋转" title="向右旋转"><RotateRightOutlined /></button>
        <button type="button" onClick={() => changeZoom(zoom - .5)} disabled={zoom <= 1} aria-label="缩小" title="缩小"><ZoomOutOutlined /></button>
        <button type="button" onClick={() => changeZoom(zoom + .5)} disabled={zoom >= 4} aria-label="放大" title="放大"><ZoomInOutlined /></button>
        <button type="button" onClick={resetTransform} aria-label="适应容器" title="适应容器"><CompressOutlined /></button>
        <span />
        <button type="button" onClick={() => onChange((index + 1) % photos.length)} aria-label="下一张" title="下一张"><RightOutlined /></button>
      </div>
    </div>,
    document.body,
  );
}

export default function PhotographyMasonry() {
  const [renderedPhotos, setRenderedPhotos] = useState<Photo[]>(photos);
  const [contentLoading, setContentLoading] = useState(true);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set());
  const [failed, setFailed] = useState<Set<number>>(() => new Set());
  const [visibleCount, setVisibleCount] = useState(initialCount);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const endpoint = process.env.NEXT_PUBLIC_STUDIO_API ?? "https://sevenme-studio.chang7an.workers.dev";
    fetch(`${endpoint}/api/content`)
      .then((response) => response.ok ? response.json() as Promise<StudioContent> : Promise.reject(new Error("摄影内容读取失败")))
      .then((value) => {
        if (!value.photos.length) return;
        setRenderedPhotos(value.photos.map((photo, index) => ({
          key: index,
          src: photo.imageUrl,
          ratio: photo.width && photo.height ? photo.width / photo.height : 1,
          alt: photo.title,
          description: photo.description,
          date: photo.date,
          location: photo.location,
          focus: "center",
        })));
        setVisibleCount(initialCount);
      })
      .catch(() => undefined)
      .finally(() => setContentLoading(false));
  }, []);

  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target || visibleCount >= renderedPhotos.length) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setVisibleCount((current) => Math.min(renderedPhotos.length, current + batchSize));
      },
      { rootMargin: "500px 0px" },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [renderedPhotos.length, visibleCount]);

  const markLoaded = (key: number) => {
    setLoaded((current) => {
      if (current.has(key)) return current;
      const next = new Set(current);
      next.add(key);
      return next;
    });
  };

  const markFailed = (key: number) => {
    setFailed((current) => new Set(current).add(key));
    markLoaded(key);
  };

  if (contentLoading) {
    return <EmptyPhotography />;
  }

  if (renderedPhotos.length === 0) {
    return <EmptyPhotography />;
  }

  return (
    <div className="photography-gallery">
      <Masonry<Photo>
          className="photography-masonry"
          columns={{ xs: 1, sm: 2, lg: 3, xl: 4 }}
          gutter={[14, 14]}
          items={renderedPhotos.slice(0, visibleCount).map((photo) => ({
            key: `photo-${photo.key}`,
            data: photo,
          }))}
          itemRender={({ data, index }) => {
            const isLoaded = loaded.has(data.key);
            const isFailed = failed.has(data.key);
            return (
              <figure
                className={`masonry-photo ${isLoaded ? "is-loaded" : ""} ${isFailed ? "is-failed" : ""}`}
                style={{ "--reveal-order": index % batchSize } as CSSProperties}
              >
                <div
                  className="masonry-photo-frame"
                  style={isLoaded ? undefined : { aspectRatio: data.ratio }}
                  role="button"
                  tabIndex={0}
                  onClick={() => setPreviewIndex(data.key)}
                  onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setPreviewIndex(data.key); }}
                >
                  {!isLoaded && (
                    <div className="masonry-photo-placeholder" aria-hidden="true">
                      <img src={`${basePath}/character-head-transparent.png`} alt="" />
                    </div>
                  )}
                  <img
                    className="masonry-gallery-image"
                    src={`${data.src}?w=720&auto=format&fit=max&q=76`}
                    alt={data.alt}
                    loading="lazy"
                    decoding="async"
                    onLoad={() => markLoaded(data.key)}
                    onError={(event) => {
                      const image = event.currentTarget;
                      if (!image.src.endsWith("/character-head-transparent.png")) {
                        image.src = `${basePath}/character-head-transparent.png`;
                      }
                      markFailed(data.key);
                    }}
                  />
                <div className="masonry-photo-info">
                  <p>{data.description || "暂无"}</p>
                  <div>
                    <span>{formatPhotoDate(data.date)}</span>
                    <span>{data.location}</span>
                  </div>
                </div>
              </div>
            </figure>
            );
          }}
      />
      <div className="gallery-load-more" ref={loadMoreRef} aria-live="polite">
        {visibleCount < renderedPhotos.length ? <><i /><span>继续向下浏览</span></> : <span>{renderedPhotos.length} / {renderedPhotos.length}</span>}
      </div>
      {previewIndex !== null && (
        <PhotoLightbox photos={renderedPhotos} index={previewIndex} onClose={() => setPreviewIndex(null)} onChange={setPreviewIndex} />
      )}
    </div>
  );
}
