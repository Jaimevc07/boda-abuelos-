"use client";

import { useEffect, useRef, useState } from "react";

/** Aparece suavemente cuando entra en pantalla. */
export default function Revelar({
  children,
  className = "",
  as: Tag = "div",
  retraso = 0,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "li";
  retraso?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={`revelar ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${retraso}ms` }}
    >
      {children}
    </Tag>
  );
}
