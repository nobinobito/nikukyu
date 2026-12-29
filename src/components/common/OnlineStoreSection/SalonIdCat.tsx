"use client";

import Image from "next/image";
import {useRef, useState} from "react";
import styles from "./OnlineStoreSection.module.css";

export function SalonIdCat() {
  const dialog = useRef<HTMLDialogElement>(null);
  const taps = useRef({count: 0, last: 0});
  const request = useRef<AbortController | null>(null);
  const [id, setId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  async function tap() {
    const now = performance.now();
    const count = now - taps.current.last > 1500 ? 1 : taps.current.count + 1;
    taps.current = {count: count % 5, last: now};
    if (count < 5) return;

    dialog.current?.showModal();
    const controller = new AbortController();
    request.current = controller;
    try {
      const response = await fetch("/api/salon-id", {
        method: "POST", cache: "no-store", signal: controller.signal,
      });
      const data = response.ok ? await response.json() : {};
      if (!controller.signal.aborted) setId(data.id ?? "");
    } catch {
      if (!controller.signal.aborted) setId("");
    }
  }

  async function copy() {
    if (!id) return;
    try {
      await navigator.clipboard.writeText(id);
      setMessage("コピーしました");
    } catch {
      setMessage("IDを選択してコピーしてください");
    }
  }

  return (
    <>
      <button type="button" className={styles.cat} onClick={tap}
              aria-label="パソコンを使う猫。5回押すとサロンIDを確認できます">
        <Image src="/home/online_store/cat_on_pc.png" width={1080} height={952} unoptimized alt="" draggable={false}/>
      </button>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="salon-id-title"
              onClose={() => {
                request.current?.abort();
                setId(null);
                setMessage("");
              }}>
        <h3 id="salon-id-title">にくきゅうのサロンID</h3>
        <div aria-live="polite" data-nosnippet="">
          {id ? (
            <>
              <strong>{id}</strong>
              <button type="button" className={styles.shop} onClick={copy}>IDをコピー</button>
              {message && <p>{message}</p>}
            </>
          ) : <p>{id === null ? "確認しています…" : "現在IDを表示できません。店頭でスタッフにお尋ねください。"}</p>}
        </div>
        <button type="button" className={styles.close} onClick={() => dialog.current?.close()}>閉じる</button>
      </dialog>
    </>
  );
}
