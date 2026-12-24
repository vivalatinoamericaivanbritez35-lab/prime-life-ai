import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    &lt;div style={{ padding: 20 }}&gt;
      &lt;h1&gt;Prime Life AI&lt;/h1&gt;
      &lt;p&gt;Contador: {count}&lt;/p&gt;
      &lt;button onClick={() =&gt; setCount(count + 1)}&gt;
        Sumar
      &lt;/button&gt;
    &lt;/div&gt;
  )
}
