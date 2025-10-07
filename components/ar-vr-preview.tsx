"use client"

import React from "react"

type ARVRPreviewProps = {
  src: string
  poster?: string
  city?: string
  k?: string // a key to force re-render when hotel changes
}

export function ARVRPreview({ src, poster, city, k }: ARVRPreviewProps) {
  const posterSrc = poster || `/3d-posters/${(city || "default").toLowerCase()}.jpg`
  const mvRef = React.useRef<any>(null)

  function setOrbit(orbit: string, target?: string) {
    try {
      const el = mvRef.current as any
      if (!el) return
      if (target) el.cameraTarget = target
      el.cameraOrbit = orbit
      if (typeof el.jumpCameraToGoal === "function") el.jumpCameraToGoal()
    } catch (e) {
      console.log("[v0] setOrbit error:", (e as Error)?.message)
    }
  }

  const handleFront = () => setOrbit("0deg 65deg 2.5m", "0m 0m 0m")
  const handleSide = () => setOrbit("90deg 65deg 2.5m", "0m 0m 0m")
  const handleTop = () => setOrbit("0deg 10deg 2.5m", "0m 0m 0m")
  const handleBack = () => setOrbit("180deg 65deg 2.5m", "0m 0m 0m")
  const handleIso = () => setOrbit("30deg 60deg 2.2m", "0m 0m 0m")
  const handleStreet = () => setOrbit("0deg 85deg 1.6m", "0m -0.1m 0m")
  const handleClose = () => setOrbit("45deg 55deg 1.2m", "0m 0m 0m")
  const handleWide = () => setOrbit("45deg 55deg 3.5m", "0m 0m 0m")
  const handleReset = () => setOrbit("45deg 55deg 2.5m", "0m 0m 0m")

  return (
    <div className="w-full">
      <div className="aspect-video w-full overflow-hidden rounded-md border bg-muted">
        {/* model-viewer custom element loaded in layout */}
        <model-viewer
          ref={mvRef}
          key={k || city || src}
          src={src}
          poster={posterSrc}
          ar
          ar-modes="webxr scene-viewer quick-look"
          camera-controls
          touch-action="none"
          interaction-policy="always-allow"
          environment-image="neutral"
          loading="lazy"
          reveal="interaction"
          interaction-prompt="auto"
          auto-rotate
          camera-orbit="45deg 55deg 2.5m"
          camera-target="0m 0m 0m"
          min-camera-orbit="auto auto 1m"
          max-camera-orbit="auto auto 10m"
          min-field-of-view="20deg"
          max-field-of-view="80deg"
          shadow-intensity="1.2"
          exposure="0.95"
          crossorigin="anonymous"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
        <button type="button" onClick={handleFront} className="px-3 py-1 rounded border text-sm hover:bg-accent">
          Front
        </button>
        <button type="button" onClick={handleSide} className="px-3 py-1 rounded border text-sm hover:bg-accent">
          Side
        </button>
        <button type="button" onClick={handleBack} className="px-3 py-1 rounded border text-sm hover:bg-accent">
          Back
        </button>
        <button type="button" onClick={handleTop} className="px-3 py-1 rounded border text-sm hover:bg-accent">
          Top
        </button>
        <button type="button" onClick={handleIso} className="px-3 py-1 rounded border text-sm hover:bg-accent">
          Isometric
        </button>
        <button type="button" onClick={handleStreet} className="px-3 py-1 rounded border text-sm hover:bg-accent">
          Street
        </button>
        <button type="button" onClick={handleClose} className="px-3 py-1 rounded border text-sm hover:bg-accent">
          Close
        </button>
        <button type="button" onClick={handleWide} className="px-3 py-1 rounded border text-sm hover:bg-accent">
          Wide
        </button>
        <button type="button" onClick={handleReset} className="px-3 py-1 rounded border text-sm hover:bg-accent">
          Reset
        </button>
      </div>
    </div>
  )
}

export default ARVRPreview
