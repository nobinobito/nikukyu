"use client";

import Image from "next/image";
import {useRef, useState} from "react";
import {photos} from "./photos";
import styles from "./SalonGallerySection.module.css";

const previewCount = 3;

export function SalonGallerySection() {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{x: number; y: number} | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : photos[index];

  function move(step: number) {
    setIndex(i => i === null ? null : (i + step + photos.length) % photos.length);
  }

  return (
    <section id="salon-gallery" className={styles.gallery} aria-labelledby="gallery-title">
      <h2 id="gallery-title">Gallery</h2>
      <p>店内ギャラリー</p>
      <div className={styles.album} id="salon-photos">
        {photos.slice(0, expanded ? photos.length : previewCount).map((photo, i) => (
          <button key={photo.src} type="button" aria-haspopup="dialog"
                  onClick={() => {
                    setIndex(i);
                    dialog.current?.showModal();
                  }}>
            <Image src={photo.src} alt={photo.alt} fill
                   sizes={i === 0 ? "(min-width: 768px) 390px, 100vw" : "(min-width: 768px) 195px, 50vw"}/>
          </button>
        ))}
      </div>
      {photos.length > previewCount && (
        <button type="button" className={styles.more} aria-expanded={expanded}
                aria-controls="salon-photos" onClick={() => {
                  if (expanded) document.getElementById("salon-gallery")?.scrollIntoView();
                  setExpanded(!expanded);
                }}>
          {expanded ? "写真をたたむ" : `すべての写真を見る（${photos.length}枚）`}
          <span aria-hidden="true">{expanded ? "−" : "＋"}</span>
        </button>
      )}
      <dialog ref={dialog} className={styles.viewer} aria-label="店内写真"
              onClose={() => setIndex(null)}
              onKeyDown={event => {
                if (event.key === "ArrowLeft") move(-1);
                if (event.key === "ArrowRight") move(1);
              }}>
        <button type="button" aria-label="閉じる" onClick={() => dialog.current?.close()}>×</button>
        <div className={styles.photo}
             onTouchStart={({touches}) => {
               touch.current = touches.length === 1 ? {x: touches[0].clientX, y: touches[0].clientY} : null;
             }}
             onTouchEnd={({changedTouches}) => {
               if (!touch.current) return;
               const dx = changedTouches[0].clientX - touch.current.x;
               const dy = changedTouches[0].clientY - touch.current.y;
               if (Math.abs(dx) > Math.max(48, Math.abs(dy))) move(dx < 0 ? 1 : -1);
               touch.current = null;
             }}>
          {current && <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw"/>}
        </div>
        <div className={styles.controls}>
          <button type="button" aria-label="前の写真" onClick={() => move(-1)}>←</button>
          <span aria-live="polite">{(index ?? 0) + 1} / {photos.length}</span>
          <button type="button" aria-label="次の写真" onClick={() => move(1)}>→</button>
        </div>
      </dialog>
    </section>
  );
}
