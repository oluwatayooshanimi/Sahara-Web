"use client";

import { useState } from "react";
import { CloseIcon, PlayIcon } from "@/components/icons";

export function VideoButton({ videoId }: { videoId: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="focus-ring pressable glass-edge mt-10 flex items-center self-start gap-2 rounded-xl bg-[#181818]/20 py-2 pl-2 pr-5 text-white backdrop-blur-sm hover:bg-[#181818]/30"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5821F] text-sm leading-none">
          <PlayIcon className="h-4 w-4" />
        </span>
        <span className="text-sm font-medium tracking-[0.2em]">PLAY</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181818]/85 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative mx-4 w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="focus-ring pressable absolute -top-12 right-0 grid h-10 w-10 place-items-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
              onClick={() => setOpen(false)}
              aria-label="Close video"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
            <div className="aspect-video w-full overflow-hidden rounded-2xl shadow-2xl">
              <iframe
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
                className="h-full w-full"
                allow="autoplay; fullscreen; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
