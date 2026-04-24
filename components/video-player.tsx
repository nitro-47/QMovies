'use client'

import { useState } from 'react'
import { AlertCircle } from 'lucide-react'

interface VideoPlayerProps {
  url: string | null
  title: string
}

export function VideoPlayer({ url, title }: VideoPlayerProps) {
  const [error, setError] = useState(false)

  if (!url || error) {
    return (
      <div className="w-full aspect-video bg-card rounded-lg flex flex-col items-center justify-center gap-4 border border-border">
        <AlertCircle className="w-12 h-12 text-muted-foreground" />
        <div className="text-center">
          <p className="text-foreground font-medium">Video not available</p>
          <p className="text-sm text-muted-foreground mt-1">
            Please configure your video provider API to enable streaming.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full aspect-video bg-black rounded-lg overflow-hidden">
      <iframe
        src={url}
        title={title}
        className="w-full h-full"
        allowFullScreen
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        onError={() => setError(true)}
      />
    </div>
  )
}
