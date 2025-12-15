"use client";

import { useEffect, useRef } from "react";

export default function SmokeBackground() {
  const target = useRef({ x: 50, y: 50 });
  const current = useRef({ x: 50, y: 50 });
  const containerRef = useRef(null);

  useEffect(() => {
    const animate = () => {
      // smooth lag (lerp)
      current.current.x += (target.current.x - current.current.x) * 0.05;
      current.current.y += (target.current.y - current.current.y) * 0.05;

      if (containerRef.current) {
        containerRef.current.style.setProperty(
          "--x",
          `${current.current.x}%`
        );
        containerRef.current.style.setProperty(
          "--y",
          `${current.current.y}%`
        );
      }

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    target.current.x = ((e.clientX - rect.left) / rect.width) * 100;
    target.current.y = ((e.clientY - rect.top) / rect.height) * 100;
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      className="relative h-screen overflow-hidden bg-[#0b0b0b]"
    >
      <div className="rainbow-smo" />
    </div>
  );
}
