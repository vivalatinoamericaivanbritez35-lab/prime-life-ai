import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ padding: 20 }}>
      <h1>Prime Life AI</h1>
      <p>Contador: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Sumar
      </button>
    </div>
  )
}
