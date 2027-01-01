"use client";

import { createPortal } from "react-dom";
import { useEffect, useState } from "react";

export interface PreviewState {
  src: string;
  name: string;
  x: number;
  y: number;
}

const WIDTH = 420;
const HEIGHT = 350;
const GAP = 24;

export function CertPreview({ src, name, x, y }: PreviewState) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const width = Math.min(WIDTH, window.innerWidth - 2 * GAP);
  const left = Math.max(
    GAP,
    x + GAP + width <= window.innerWidth ? x + GAP : x - GAP - width
  );
  const top = Math.max(
    GAP,
    Math.min(y - HEIGHT / 2, window.innerHeight - HEIGHT - GAP)
  );

  return createPortal(
    <div
      aria-hidden="true"
      className="cert-preview-float"
      style={{ left, top, width }}
    >
      <p className="cert-preview-bar">
        <span className="cert-preview-cmd">$ open</span> {name}
      </p>
      <iframe
        src={src}
        title={name}
        className="cert-preview-frame"
      />
    </div>,
    document.body
  );
}
