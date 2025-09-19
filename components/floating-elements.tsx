"use client"

import { useEffect, useState } from "react"

interface FloatingElement {
  id: number
  x: number
  y: number
  size: number
  speed: number
  opacity: number
  shape: "circle" | "square" | "triangle"
}

export default function FloatingElements() {
  const [elements, setElements] = useState<FloatingElement[]>([])

  useEffect(() => {
    const createElements = () => {
      const newElements: FloatingElement[] = []
      for (let i = 0; i < 15; i++) {
        newElements.push({
          id: i,
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          size: Math.random() * 20 + 10,
          speed: Math.random() * 0.5 + 0.1,
          opacity: Math.random() * 0.3 + 0.1,
          shape: ["circle", "square", "triangle"][Math.floor(Math.random() * 3)] as "circle" | "square" | "triangle",
        })
      }
      setElements(newElements)
    }

    createElements()

    const animateElements = () => {
      setElements((prev) =>
        prev.map((element) => ({
          ...element,
          y: element.y - element.speed,
          x: element.x + Math.sin(element.y * 0.01) * 0.5,
          y: element.y < -element.size ? window.innerHeight + element.size : element.y - element.speed,
        })),
      )
    }

    const interval = setInterval(animateElements, 50)
    return () => clearInterval(interval)
  }, [])

  const getShapeStyle = (element: FloatingElement) => {
    const baseStyle = {
      position: "absolute" as const,
      left: `${element.x}px`,
      top: `${element.y}px`,
      width: `${element.size}px`,
      height: `${element.size}px`,
      opacity: element.opacity,
      background: "linear-gradient(45deg, var(--primary), var(--secondary))",
      pointerEvents: "none" as const,
      transition: "all 0.05s linear",
    }

    switch (element.shape) {
      case "circle":
        return { ...baseStyle, borderRadius: "50%" }
      case "square":
        return { ...baseStyle, borderRadius: "4px" }
      case "triangle":
        return {
          ...baseStyle,
          background: "transparent",
          borderLeft: `${element.size / 2}px solid transparent`,
          borderRight: `${element.size / 2}px solid transparent`,
          borderBottom: `${element.size}px solid var(--accent)`,
          width: "0",
          height: "0",
        }
      default:
        return baseStyle
    }
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((element) => (
        <div key={element.id} style={getShapeStyle(element)} />
      ))}
    </div>
  )
}
