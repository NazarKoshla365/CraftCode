import { useState } from 'react'

function App() {
  const [message, setMessage] = useState('')

  const handleHello = () => {
    // Invia un messaggio al backend (code.ts)
    parent.postMessage({ pluginMessage: { type: 'hello' } }, '*')
  }

  // Ascolta i messaggi di ritorno dal backend
  window.onmessage = (event) => {
    const msg = event.data.pluginMessage
    if (msg?.type === 'hello-reply') {
      setMessage(msg.text)
    }
  }

  return (
    <div className="p-4 bg-gray-100 min-h-screen font-sans">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">CraftCode</h1>
      <button
        onClick={handleHello}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
      >
        Say Hello
      </button>
      {message && (
        <p className="mt-4 text-green-700 bg-green-100 border border-green-300 rounded p-3">
          {message}
        </p>
      )}
    </div>
  )
}

export default App