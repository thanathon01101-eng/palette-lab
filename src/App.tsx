// import { useState, useEffect } from "react"

// function randomChannel(): string {
//   const r = Math.floor(Math.random() * 256)
//   const hex = r.toString(16)
//   return hex.padStart(2, "0")
// }

// function randomHex(): string {
//   const r = randomChannel()
//   const g = randomChannel()
//   const b = randomChannel()
//   return `#${r}${g}${b}`
// }

// function randomPalette(): string[] {
//   const colors: string[] = []
//   for (let i = 0; i < 5; i++) {
//     colors.push(randomHex())
//   }
//   return colors
// }

// function App() {
//   const [colors, setColors] = useState(randomPalette())

//   useEffect(() => {
//     function handleKeyDown(event: KeyboardEvent) {
//       if (event.code === "Space") {
//         event.preventDefault()
//         setColors(randomPalette())
//       }
//     }

//     window.addEventListener("keydown", handleKeyDown)
//     return () => window.removeEventListener("keydown", handleKeyDown)
//   }, [])

//     return (
//     <main className="p-8">
//       <h1 className="text-3xl font-bold">Palette Lab</h1>

//       <div className="mt-6 flex gap-4">
//         {colors.map((color, index) => (
//           <div key={index} className="flex flex-col items-center gap-2">
//             <div className="h-32 w-32 rounded-xl" style={{ backgroundColor: color }}></div>
//             <p className="font-mono">{color}</p>
//           </div>
//         ))}
//       </div>

//       <p className="mt-6 text-gray-500">กด Spacebar เพื่อสุ่มสีใหม่</p>
//     </main>
//   )
// }
// export default App

//=======================================================================================

import { useState, useEffect } from "react"

type Color = {
  hex: string
  locked: boolean
}

function randomChannel(): string {
  const r = Math.floor(Math.random() * 256)
  const hex = r.toString(16)
  return hex.padStart(2, "0")
}
function randomHex(): string {
  const r = randomChannel()
  const g = randomChannel()
  const b = randomChannel()
  return `#${r}${g}${b}`
}

function randomPalette(): Color[] {
  const colors: Color[] = []
  for (let i = 0; i < 5; i++) {
    colors.push({ hex: randomHex(), locked: false })
  }
  return colors
}

function channelToLinear(value: number): number {
  const c = value / 255
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

function luminance(hex: string): number {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return 0.2126 * channelToLinear(r) + 0.7152 * channelToLinear(g) + 0.0722 * channelToLinear(b)
}

function contrastRatio(hex1: string, hex2: string): number {
  const l1 = luminance(hex1)
  const l2 = luminance(hex2)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}

function getTextColor(hex: string): string {
  const withWhite = contrastRatio(hex, "#ffffff")
  const withBlack = contrastRatio(hex, "#000000")
  return withWhite >= withBlack ? "#ffffff" : "#000000"
}

function wcagLevel(ratio: number): string {
  if (ratio >= 7) return "AAA"
  if (ratio >= 4.5) return "AA"
  if (ratio >= 3) return "AA Large"
  return "Fail"
}

function App() {
  const [colors, setColors] = useState(randomPalette())

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.code === "Space") {
        event.preventDefault()
        setColors((prev) =>
          prev.map((c) => (c.locked ? c : { ...c, hex: randomHex() }))
        )
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  function toggleLock(index: number) {
    setColors((prev) =>
      prev.map((c, i) => (i === index ? { ...c, locked: !c.locked } : c))
    )
  }

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Palette Lab</h1>

      <div className="mt-6 flex gap-4">
        {colors.map((color, index) => (
          <div key={index} className="flex flex-col items-center gap-2">
                        <div
              className="flex h-32 w-32 flex-col items-center justify-end justify-center rounded-xl p-3"
              style={{ backgroundColor: color.hex, color: getTextColor(color.hex) }}
            >
              <p className="font-mono">{color.hex}</p>
                            <p className="text-xs">
                {contrastRatio(color.hex, getTextColor(color.hex)).toFixed(2)}:1 · {wcagLevel(contrastRatio(color.hex, getTextColor(color.hex)))}
              </p>
            </div>
            <button
              onClick={() => toggleLock(index)}
              className="rounded-lg border px-3 py-1"
            >
              {color.locked ? "🔒 Locked" : "🔓 Unlocked"}
            </button>
          </div>
        ))}
      </div>

      <p className="mt-6 text-gray-500">กด Spacebar เพื่อสุ่มสีใหม่</p>
    </main>
  )
}

export default App