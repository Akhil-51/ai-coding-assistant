import { useState } from 'react'
import './CodeAssistant.css'

function CodeAssistant() {
  const [code, setCode] = useState('')
  const [prompt, setPrompt] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)
  const [mode, setMode] = useState('explain')

const handleSubmit = async () => {
  if (!prompt.trim() && !code.trim()) return
  setLoading(true)
  setResponse('')
  try {
    const res = await fetch('http://127.0.0.1:8000/assist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode, code, prompt })
    })
    const data = await res.json()
    setResponse(data.response)
  } catch (error) {
    setResponse('Error connecting to backend. Make sure the server is running.')
  } finally {
    setLoading(false)
  }
}
  return (
    <div className="assistant-container">
      <div className="assistant-card">

        <div className="mode-selector">
          {['explain', 'generate', 'debug'].map(m => (
            <button
              key={m}
              className={`mode-btn ${mode === m ? 'active' : ''}`}
              onClick={() => setMode(m)}
            >
              {m === 'explain' ? ' Explain' : m === 'generate' ? ' Generate' : ' Debug'}
            </button>
          ))}
        </div>

        <div className="input-section">
          <textarea
            className="code-input"
            placeholder={mode === 'generate' ? 'Describe what code you want...' : 'Paste your code here...'}
            value={code}
            onChange={e => setCode(e.target.value)}
            rows={8}
          />
          <input
            className="prompt-input"
            placeholder={
              mode === 'explain' ? 'What do you want to know about this code?' :
              mode === 'generate' ? 'Any additional instructions?' :
              'Paste your error message here...'
            }
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
          />
          <button
            className="submit-btn"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? 'Thinking...' : mode === 'explain' ? ' Explain Code' : mode === 'generate' ? ' Generate Code' : ' Fix Bug'}
          </button>
        </div>

        {response && (
          <div className="response-box">
            <h3>Response</h3>
            <pre>{response}</pre>
          </div>
        )}

      </div>
    </div>
  )
}

export default CodeAssistant