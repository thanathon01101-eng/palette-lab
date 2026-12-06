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

function App() {
  const color = randomHex()

  return (
    <main>
      <h1 className="text-3xl font-bold">Palette Lab</h1>
      <div className="h-32 w-32 rounded-xl" style={{ backgroundColor: color }}></div>
      <p>{color}</p>
    </main>
  )
}

export default App
