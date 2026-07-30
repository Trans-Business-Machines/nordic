"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import useSWR from "swr"

const VIDEO_URL =
  "https://opuhipthtvmieutlayfv.supabase.co/storage/v1/object/public/media/prop_videos/hero_video.mp4"
const FALLBACK_IMAGE = "/images/hero.png"

async function checkVideoAvailable(url: string) {
  const res = await fetch(url, { headers: { Range: "bytes=0-0" } })

  if (!res.ok && res.status !== 206) {
    throw new Error("Hero video unavailable")
  }

  return url
}

export function HeroBackground() {
  const { data: videoUrl, error } = useSWR(VIDEO_URL, checkVideoAvailable)
  const [videoFailed, setVideoFailed] = useState(false)

  const showVideo = Boolean(videoUrl) && !error && !videoFailed

  return (
    <>
      <div
        className={cn(
          "absolute inset-0 bg-cover bg-center transition-opacity duration-700",
          showVideo ? "opacity-0" : "opacity-100"
        )}
        style={{ backgroundImage: `url(${FALLBACK_IMAGE})` }}
      />

      {showVideo && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={videoUrl}
          poster={FALLBACK_IMAGE}
          autoPlay
          loop
          muted={true}
          playsInline
          onError={() => setVideoFailed(true)}
        />
      )}
    </>
  )
}
