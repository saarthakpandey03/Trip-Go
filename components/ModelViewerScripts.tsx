'use client';

import Script from 'next/script';

export default function ModelViewerScripts() {
  return (
    <>
      <Script
        id="model-viewer-module"
        type="module"
        src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js"
        strategy="afterInteractive"
        crossOrigin="anonymous"
        onLoad={() => console.log("[TripGo] model-viewer loaded (module)")}
        onError={(e) => console.error("[TripGo] model-viewer module failed to load", e)}
      />
      <Script
        id="model-viewer-nomodule"
        noModule
        src="https://unpkg.com/@google/model-viewer/dist/model-viewer-legacy.js"
        strategy="afterInteractive"
        crossOrigin="anonymous"
        onLoad={() => console.log("[TripGo] model-viewer loaded (nomodule)")}
        onError={(e) => console.error("[TripGo] model-viewer nomodule failed to load", e)}
      />
    </>
  );
}
