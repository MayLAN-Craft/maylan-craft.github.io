"use client";

import { useEffect, useState } from "react";
import type { ServerStatus } from "@/lib/mcping";
import styles from "./OnlineStatus.module.css";

const REFRESH_MS = 30_000;

function plural(n: number, one: string, few: string, many: string) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export function OnlineStatus() {
  const [status, setStatus] = useState<ServerStatus | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      if (document.hidden) return;
      try {
        const res = await fetch("/api/status");
        if (!res.ok) throw new Error(String(res.status));
        const data: ServerStatus = await res.json();
        if (!cancelled) setStatus(data);
      } catch {
        if (!cancelled) {
          setStatus({ online: false, players: null, version: null, checkedAt: Date.now() });
        }
      }
    };

    load();
    const timer = setInterval(load, REFRESH_MS);
    document.addEventListener("visibilitychange", load);
    return () => {
      cancelled = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", load);
    };
  }, []);

  const state = status === null ? "loading" : status.online ? "online" : "offline";
  const players = status?.players ?? null;
  const fill = players && players.max > 0 ? Math.min(1, players.online / players.max) : 0;

  return (
    <div className={styles.panel} data-state={state} aria-live="polite">
      <div className={styles.head}>
        <span className={styles.dot} aria-hidden="true" />
        <span className={styles.title}>
          {state === "loading" && "Проверяем сервер…"}
          {state === "online" && "Сервер онлайн"}
          {state === "offline" && "Сервер недоступен"}
        </span>
        {status?.version && <span className={styles.version}>{status.version}</span>}
      </div>

      <div className={styles.count}>
        {players ? (
          <>
            <strong>{players.online}</strong>
            <span className={styles.max}>/ {players.max}</span>
            <span className={styles.unit}>
              {plural(players.online, "игрок", "игрока", "игроков")} сейчас
            </span>
          </>
        ) : (
          <>
            <strong>—</strong>
            <span className={styles.unit}>
              {state === "loading" ? "загружаем онлайн" : "попробуйте позже"}
            </span>
          </>
        )}
      </div>

      <div className={styles.bar} aria-hidden="true">
        <div className={styles.fill} style={{ width: `${fill * 100}%` }} />
      </div>
    </div>
  );
}
