import { useState } from 'react'
import './App.css'

function App() {
  const [dark, setDark] = useState(false)

  return (
    <div className={dark ? 'container dark' : 'container light'}>
      <h2>{dark ? 'Dark Mode' : 'Light Mode'}</h2>

      <button onClick={() => setDark(!dark)}>
        Switch to {dark ? 'Light' : 'Dark'} Mode
      </button>
    </div>
  )
}

export default App