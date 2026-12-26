// Wellyura grouped property upgrade
"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import { useRef, useState } from "react";

export type PropertyPhoto = { src: string; alt: string };

export function PropertyGallery({ photos, name }: {
  photos: PropertyPhoto[];
  name: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [active, setActive] = useState(0);

  if (photos.length === 0) return null;

  const current = photos[active] ?? photos[0];
  const previews = photos.slice(0, 5);

  function openGallery(index: number, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setActive(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }

  function move(direction: number) {
    setActive((index) => (index + direction + photos.length) % photos.length);
  }

  return (
    <section className="property-gallery" aria-label={`${name} photo gallery`}>
      <div className="property-gallery-preview">
        <div className="property-gallery-grid" data-count={previews.length}>
          {previews.map((photo, index) => (
            <button
              type="button"
              className="property-gallery-tile"
              key={photo.src}
              aria-label={`Open photo ${index + 1}: ${photo.alt}`}
              onClick={(event) => openGallery(index, event.currentTarget)}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={index === 0 ? "(max-width: 700px) 100vw, 50vw" : "(max-width: 700px) 50vw, 25vw"}
                loading={index === 0 ? "eager" : "lazy"}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          className="property-gallery-all"
          onClick={(event) => openGallery(0, event.currentTarget)}
        >
          <Images size={18} aria-hidden="true" />
          View all {photos.length} {photos.length === 1 ? "photo" : "photos"}
        </button>
      </div>
      <dialog
        ref={dialogRef}
        className="property-gallery-dialog"
        aria-label={`${name} full photo gallery`}
        onClose={() => triggerRef.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className="property-gallery-dialog-head">
          <div>
            <strong>{name}</strong>
            <p role="status" aria-live="polite">Photo {active + 1} of {photos.length}</p>
          </div>
          <button type="button" className="property-gallery-control" aria-label="Close gallery" onClick={() => dialogRef.current?.close()}>
            <X size={24} aria-hidden="true" />
          </button>
        </div>
        <div className="property-gallery-viewer">
          <Image key={current.src} src={current.src} alt={current.alt} fill sizes="(max-width: 700px) 100vw, 1120px" />
          {photos.length > 1 && (
            <>
              <button type="button" className="property-gallery-control property-gallery-prev" aria-label="Previous photo" onClick={() => move(-1)}>
                <ChevronLeft size={26} aria-hidden="true" />
              </button>
              <button type="button" className="property-gallery-control property-gallery-next" aria-label="Next photo" onClick={() => move(1)}>
                <ChevronRight size={26} aria-hidden="true" />
              </button>
            </>
          )}
        </div>
        <p className="property-gallery-caption">{current.alt}</p>
        <div className="property-gallery-thumbnails" aria-label="Choose a photo">
          {photos.map((photo, index) => (
            <button
              type="button"
              key={photo.src}
              aria-label={`View photo ${index + 1}: ${photo.alt}`}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            >
              <Image src={photo.src} alt="" fill sizes="96px" loading="lazy" />
            </button>
          ))}
        </div>
      </dialog>
    </section>
  );
}
