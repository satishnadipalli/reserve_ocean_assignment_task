"use client"

import type React from "react"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { useIntersectionObserver } from "@/hooks/use-intersection-observer"

interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string
  alt: string
  className?: string
  fallback?: string
}

export function LazyImage({ src, alt, className, fallback, ...props }: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: true,
  })

  const shouldLoad = isIntersecting
  const imageSrc = hasError ? fallback || "/placeholder.svg?height=400&width=600&text=Image+Not+Found" : src

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      {shouldLoad && (
        <img
          src={imageSrc || "/placeholder.svg"}
          alt={alt}
          className={cn("transition-opacity duration-300", isLoaded ? "opacity-100" : "opacity-0", className)}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          {...props}
        />
      )}

      {!isLoaded && shouldLoad && <div className={cn("absolute inset-0 bg-muted animate-pulse", className)} />}

      {!shouldLoad && <div className={cn("bg-muted", className)} />}
    </div>
  )
}
