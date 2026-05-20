import React from "react";

export default function PageLoader({ visible = false }: { visible?: boolean }) {
  if (!visible) return null;

  return (
    <div
      aria-hidden={!visible}
      className="pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center bg-white">
      <div className="flex items-center justify-center">
        <video
          src="/Sequence 01_9.mp4"
          className="h-[90px] w-auto object-contain sm:h-[120px] md:h-[150px] lg:h-[180px]"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>
    </div>
  );
}
