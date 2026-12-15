import { useEffect, useRef, type RefObject } from 'react'
import type Pixel from '../renderer/interface/Pixel'

const css = `
.pixel-scene {
  perspective: 1200px;
  display: grid;
  place-items: center;
  padding: 2rem;
}

.pixel-canvas {
  background: #000;
  border-radius: 6px;
  image-rendering: pixelated;
  transform-style: preserve-3d;
  transition: transform 0.6s ease;
}

.pixel-scene.tilted .pixel-canvas {
  transform: rotateX(55deg) rotateZ(-35deg);
}
`

export function Present(ctx: CanvasRenderingContext2D, buf: Pixel[], w: number, h: number) {
  const image = ctx.createImageData(w, h)
  const d = image.data
  for (let i = 0; i < w * h; i++) {
    const o = i * 4
    d[o] = buf[i].Red
    d[o + 1] = buf[i].Green
    d[o + 2] = buf[i].Blue
    d[o + 3] = 255
  }
  ctx.putImageData(image, 0, 0)
}

interface PixelGridProps {
  p_n_Cols: number
  p_n_Rows: number
  p_n_PixelSize: number
  p_CanvasRef: RefObject<HTMLCanvasElement | null>
  p_b_Tilted: boolean
}


export function PixelGridCreator({ p_n_Cols, p_n_Rows, p_n_PixelSize, p_b_Tilted, p_CanvasRef }: PixelGridProps) {
  return (
    <>
      <style>{css}</style>
      <div className={`pixel-scene ${p_b_Tilted ? 'tilted' : ''}`}>
        <canvas
          ref={p_CanvasRef}
          className="pixel-canvas"
          width={p_n_Cols}
          height={p_n_Rows}
          style={{ width: p_n_Cols * p_n_PixelSize, height: p_n_Rows * p_n_PixelSize }}
        />
      </div>
    </>
  )
}