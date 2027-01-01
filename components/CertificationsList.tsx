"use client";

import { PointerEvent, useCallback, useEffect, useState } from "react";
import { CertificationCard } from "@/components/CertificationCard";
import { CertPreview, type PreviewState } from "@/components/CertPreview";
import { certifications, type Certification } from "@/data/certifications";

export function CertificationsList() {
  const [hovered, setHovered] = useState<PreviewState | null>(null);

  const showPreview = useCallback(
    (cert: Certification, e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !cert.pdfPath) return;
      setHovered({
        src: cert.pdfPath,
        name: cert.title,
        x: e.clientX,
        y: e.clientY,
      });
    },
    []
  );

  const hide = useCallback(() => setHovered(null), []);

  useEffect(() => {
    const onScroll = () => setHovered(null);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <p className="cert-summary">
        total {certifications.length} ·{" "}
        <span className="cert-summary-accent">
          {certifications.length} certifications obtenues
        </span>
      </p>

      <ul className="cert-grid">
        {certifications.map((cert) => (
          <CertificationCard
            key={cert.id}
            cert={cert}
            onHover={showPreview}
            onLeave={hide}
          />
        ))}
      </ul>

      {hovered && <CertPreview {...hovered} />}
    </>
  );
}
