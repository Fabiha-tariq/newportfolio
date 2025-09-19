"use client"

import { useEffect } from "react"

export default function PerformanceMonitor() {
  useEffect(() => {
    // Monitor Core Web Vitals
    if (typeof window !== "undefined" && "performance" in window) {
      // Largest Contentful Paint
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === "largest-contentful-paint") {
            console.log("LCP:", entry.startTime)
          }
        }
      })

      try {
        observer.observe({ type: "largest-contentful-paint", buffered: true })
      } catch (e) {
        // Fallback for browsers that don't support the observer
      }

      // First Input Delay
      const fidObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === "first-input") {
            console.log("FID:", entry.processingStart - entry.startTime)
          }
        }
      })

      try {
        fidObserver.observe({ type: "first-input", buffered: true })
      } catch (e) {
        // Fallback for browsers that don't support the observer
      }

      // Cumulative Layout Shift
      let clsValue = 0
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === "layout-shift" && !entry.hadRecentInput) {
            clsValue += entry.value
          }
        }
      })

      try {
        clsObserver.observe({ type: "layout-shift", buffered: true })
      } catch (e) {
        // Fallback for browsers that don't support the observer
      }

      // Report CLS on page unload
      const reportCLS = () => {
        console.log("CLS:", clsValue)
      }

      window.addEventListener("beforeunload", reportCLS)

      return () => {
        observer.disconnect()
        fidObserver.disconnect()
        clsObserver.disconnect()
        window.removeEventListener("beforeunload", reportCLS)
      }
    }
  }, [])

  return null
}
