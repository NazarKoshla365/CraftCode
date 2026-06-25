import { useState, useEffect } from 'react'
import { Sparkles, Copy, Check, Loader2, Code, ChevronDown, Coffee } from 'lucide-react'

type Framework = 'react' | 'vue' | 'angular'
type Styling = 'css' | 'tailwind' | 'scss'

function App() {
  const [framework, setFramework] = useState<Framework>('react')
  const [styling, setStyling] = useState<Styling>('tailwind')
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleGenerate = () => {
    setLoading(true)
    parent.postMessage(
      {
        pluginMessage: {
          type: 'generate',
          framework,
          styling,
        },
      },
      '*'
    )
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
  }

 
  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000)
      return () => clearTimeout(timer)
    }
  }, [copied])

 
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const msg = event.data.pluginMessage
      if (msg?.type === 'code') {
        setCode(msg.code)
        setLoading(false)
      } else if (msg?.type === 'error') {
        setCode(`// Error: ${msg.message}`)
        setLoading(false)
      }
    }

    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  return (
    <div className="flex flex-col h-screen bg-[#F9FAFB] text-gray-900 font-sans antialiased selection:bg-blue-100">
      
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 text-white p-1 rounded-md shadow-sm">
            <Code className="h-4 w-4" />
          </div>
          <h1 className="text-sm font-bold tracking-tight text-gray-900">
            Craft<span className="text-blue-600">Code</span>
          </h1>
        </div>
        <span className="text-[10px] font-bold px-1.5 py-0.5 bg-gray-100 text-gray-700 rounded border border-gray-200 shadow-sm">
          v0.1.0
        </span>
      </header>

      <div className="p-4 bg-white border-b border-gray-200 space-y-4 shadow-sm">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-700 tracking-wider uppercase">
              Framework
            </label>
            <div className="relative">
              <select
                value={framework}
                onChange={(e) => setFramework(e.target.value as Framework)}
                className="w-full appearance-none bg-gray-50 hover:bg-gray-100/80 border border-gray-300 rounded-lg pl-3 pr-8 py-2 text-sm text-gray-900 font-semibold transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-sm"
              >
                <option value="react">React</option>
                <option value="vue">Vue</option>
                <option value="angular">Angular</option>
              </select>
              <ChevronDown className="absolute right-2.5 top-2.5 h-4 w-4 text-gray-500 pointer-events-none" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-700 tracking-wider uppercase">
              Styling
            </label>
            <div className="relative">
              <select
                value={styling}
                onChange={(e) => setStyling(e.target.value as Styling)}
                className="w-full appearance-none bg-gray-50 hover:bg-gray-100/80 border border-gray-300 rounded-lg pl-3 pr-8 py-2 text-sm text-gray-900 font-semibold transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-sm"
              >
                <option value="css">Pure CSS</option>
                <option value="tailwind">Tailwind CSS</option>
                <option value="scss">SCSS (Soon)</option>
              </select>
              <ChevronDown className="absolute right-2.5 top-2.5 h-4 w-4 text-gray-500 pointer-events-none" />
            </div>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full h-10 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold text-sm rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-sm shadow-blue-500/10 hover:shadow-md active:scale-[0.99]"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
              <span>Generating code...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              <span>Generate Code</span>
            </>
          )}
        </button>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-gray-100/80 border-b border-gray-200 px-4 py-2 flex items-center justify-between">
          <span className="text-xs font-bold text-gray-600 tracking-wider uppercase">
            Generated Code
          </span>
          {code && (
            <button
              onClick={handleCopy}
              className={`text-xs font-bold px-2.5 py-1 rounded-md border flex items-center gap-1.5 transition-all duration-200 shadow-sm ${
                copied
                  ? 'bg-green-600 text-white border-green-600 hover:bg-green-700'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 stroke-[3]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3 stroke-[2.5]" />
                  <span>Copy</span>
                </>
              )}
            </button>
          )}
        </div>

        <div className="flex-1 overflow-auto bg-white p-4 relative">
          {code ? (
            <pre className="text-xs bg-[#FAF9F6] border border-gray-200 rounded-lg p-3 text-gray-900 font-mono whitespace-pre-wrap leading-relaxed shadow-inner">
              {code}
            </pre>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-gray-200 rounded-xl m-1 bg-gray-50/30">
              <div className="p-3 bg-gray-100 rounded-full text-blue-600 mb-3 border border-gray-200 shadow-sm">
                <Sparkles className="h-5 w-5" />
              </div>
              <p className="text-sm font-bold text-gray-800">Ready for Magic</p>
              <p className="text-xs text-gray-500 font-medium max-w-[220px] mt-1">
                Select any element in Figma and click the button above.
              </p>
            </div>
          )}
        </div>
      </div>
      <footer className="px-4 py-2.5 border-t border-gray-200 bg-white flex items-center justify-between text-[10px] font-bold text-gray-500 shadow-inner">
        <div>
          CraftCode • Open Source on GitHub
        </div>
        
        <a
          href="https://www.buymeacoffee.com/tuo-username"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-md border border-amber-300 transition-colors duration-200 shadow-sm"
        >
          <Coffee className="h-3.5 w-3.5 text-amber-700 stroke-[2.5]" />
          <span>Buy me a coffee</span>
        </a>
      </footer>
    </div>
  )
}

export default App