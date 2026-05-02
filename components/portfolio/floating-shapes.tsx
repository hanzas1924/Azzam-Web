"use client"

import { useEffect, useState } from "react"

interface Shape {
  id: number
  type: "circle" | "square" | "x" | "triangle" | "bracket"
  x: number
  y: number
  size: number
  opacity: number
  rotation: number
  filled: boolean
}

export function FloatingShapes() {
  const [shapes, setShapes] = useState<Shape[]>([])

  useEffect(() => {
    const generatedShapes: Shape[] = []
    const types: Shape["type"][] = ["circle", "square", "x", "triangle", "bracket"]
    
    for (let i = 0; i < 20; i++) {
      generatedShapes.push({
        id: i,
        type: types[Math.floor(Math.random() * types.length)],
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 30 + 15,
        opacity: Math.random() * 0.3 + 0.1,
        rotation: Math.random() * 360,
        filled: Math.random() > 0.7,
      })
    }
    setShapes(generatedShapes)
  }, [])

  const renderShape = (shape: Shape) => {
    const style = {
      left: `${shape.x}%`,
      top: `${shape.y}%`,
      transform: `rotate(${shape.rotation}deg)`,
      opacity: shape.opacity,
    }

    switch (shape.type) {
      case "circle":
        return (
          <div
            key={shape.id}
            className="absolute animate-pulse"
            style={style}
          >
            <div
              className={`rounded-full border-2 border-primary ${shape.filled ? "bg-primary" : ""}`}
              style={{ width: shape.size, height: shape.size }}
            />
          </div>
        )
      case "square":
        return (
          <div
            key={shape.id}
            className="absolute"
            style={style}
          >
            <div
              className={`border-2 border-primary/50 ${shape.filled ? "bg-primary/20" : ""}`}
              style={{ width: shape.size, height: shape.size }}
            />
          </div>
        )
      case "x":
        return (
          <div
            key={shape.id}
            className="absolute text-primary/40 font-light"
            style={{ ...style, fontSize: shape.size }}
          >
            ×
          </div>
        )
      case "triangle":
        return (
          <div
            key={shape.id}
            className="absolute"
            style={style}
          >
            <svg
              width={shape.size}
              height={shape.size}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="text-primary/30"
              strokeWidth="1"
            >
              <path d="M12 2L22 22H2L12 2Z" />
            </svg>
          </div>
        )
      case "bracket":
        return (
          <div
            key={shape.id}
            className="absolute"
            style={style}
          >
            <svg
              width={shape.size}
              height={shape.size}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="text-primary/30"
              strokeWidth="1"
            >
              <path d="M4 4L4 20M4 4L12 4M4 20L12 20" />
              <path d="M20 4L20 20M20 4L12 4M20 20L12 20" />
            </svg>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map(renderShape)}
    </div>
  )
}
