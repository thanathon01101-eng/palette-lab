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
            <div className="h-32 w-32 rounded-xl" style={{ backgroundColor: color.hex }}></div>
            <p className="font-mono">{color.hex}</p>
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