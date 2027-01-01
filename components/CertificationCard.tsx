"use client";

import { PointerEvent } from "react";
import { CheckCircle, ExternalLink, FileText } from "lucide-react";
import type { Certification } from "@/data/certifications";

type Props = {
  cert: Certification;
  onHover: (cert: Certification, e: PointerEvent) => void;
  onLeave: () => void;
};

export function CertificationCard({ cert, onHover, onLeave }: Props) {
  const href = cert.credentialUrl || cert.pdfPath;

  return (
    <li
      onPointerMove={(e) => onHover(cert, e)}
      onPointerLeave={onLeave}
      className={`cert-card${cert.type === "specialization" ? " cert-card--special" : ""}`}
    >
      <div className="cert-card-head">
        <CheckCircle
          className="cert-card-check"
          size={16}
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <h3 className="cert-card-title">{cert.title}</h3>
      </div>

      <p className="cert-card-meta">
        {cert.provider} · {cert.issued}
      </p>

      <div className="cert-card-tags">
        {cert.skills.map((skill) => (
          <span key={skill} className="cert-tag">
            {skill}
          </span>
        ))}
      </div>

      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="cert-card-link"
        aria-label={`Voir ${cert.title}`}
      >
        {cert.credentialUrl ? (
          <>
            <ExternalLink size={13} strokeWidth={1.7} aria-hidden="true" />
            Vérifier
          </>
        ) : (
          <>
            <FileText size={13} strokeWidth={1.7} aria-hidden="true" />
            Voir PDF
          </>
        )}
      </a>
    </li>
  );
}
