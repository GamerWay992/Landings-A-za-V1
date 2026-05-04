"use client";

import { useState } from "react";

const TERMINATOR_URL = "https://terminator.aeza.net/";

export function TerminalPlaceholder() {
  const [hasLoaded, setHasLoaded] = useState(false);

  return (
    <div className="panel relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(24,60,150,0.08),transparent_24%)]" />

      <div className="relative flex items-center justify-between border-b border-[color:var(--line)] bg-[rgba(8,12,20,0.92)] px-5 py-4 backdrop-blur-sm sm:px-6">
        <div className="flex items-center gap-2">
          <span className="showcase-status-dot showcase-status-dot--large showcase-status-dot--pink showcase-status-dot--delay-0" />
          <span className="showcase-status-dot showcase-status-dot--large showcase-status-dot--amber showcase-status-dot--delay-1" />
          <span className="showcase-status-dot showcase-status-dot--large showcase-status-dot--green showcase-status-dot--delay-2" />
        </div>
        <span className="technical-pill">Terminator</span>
      </div>

      {/* Реальный embed Terminator.
          Если AÉZA изменит домен, query-параметры или iframe-политику,
          править нужно этот компонент, а не весь funnel-flow. */}
      <div className="relative h-[46rem] overflow-hidden bg-[linear-gradient(180deg,#101826,#0b1320)] sm:h-[61rem]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(36,87,214,0.16),transparent_28%)]" />

        {!hasLoaded ? (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[color:var(--brand)]" />
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-[rgba(226,232,240,0.7)]">
                Loading Terminator
              </span>
            </div>
            <p className="copy-soft max-w-md text-sm leading-6">
              If the live terminal does not appear, your browser may be blocking third-party
              embedding. You can still open Terminator directly below.
            </p>
          </div>
        ) : null}

        <iframe
          src={TERMINATOR_URL}
          title="AÉZA Terminator"
          className="relative z-0 h-full w-full bg-transparent"
          allow="clipboard-read; clipboard-write; fullscreen"
          loading="eager"
          referrerPolicy="strict-origin-when-cross-origin"
          // По onLoad можно при необходимости триггерить analytics-событие
          // "терминал реально загрузился", а не просто секция попала во viewport.
          onLoad={() => setHasLoaded(true)}
        />
      </div>

      <div className="relative flex flex-col gap-3 border-t border-[color:var(--line)] bg-[rgba(8,12,20,0.92)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="copy-soft text-sm leading-6">
          Live session powered by AÉZA Terminator.
        </p>
        <a
          href={TERMINATOR_URL}
          target="_blank"
          rel="noreferrer"
          className="button-secondary inline-flex w-full items-center justify-center px-5 py-3 text-sm sm:w-auto"
        >
          Open Terminator in new tab
        </a>
      </div>
    </div>
  );
}
