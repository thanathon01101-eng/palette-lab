import { useState, useEffect } from "react"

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

function randomPalette(): string[] {
  const colors: string[] = []
  for (let i = 0; i < 5; i++) {
    colors.push(randomHex())
  }
  return colors
}

function App() {
  const [colors, setColors] = useState(randomPalette())

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.code === "Space") {
        event.preventDefault()
        setColors(randomPalette())
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

    return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Palette Lab</h1>

      <div className="mt-6 flex gap-4">
        {colors.map((color, index) => (
          <div key={index} className="flex flex-col items-center gap-2">
            <div className="h-32 w-32 rounded-xl" style={{ backgroundColor: color }}></div>
            <p className="font-mono">{color}</p>
          </div>
        ))}
      </div>

      <p className="mt-6 text-gray-500">กด Spacebar เพื่อสุ่มสีใหม่</p>
    </main>
  )
}
export default App
