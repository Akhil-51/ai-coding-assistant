import './App.css'
import Threads from './components/Threads'
import CodeAssistant from './components/CodeAssistant'

function App() {
  return (
    <div className="app-container">
      <div className="threads-hero">
        <Threads
          amplitude={1.5}
          distance={0.3}
          enableMouseInteraction={true}
          color={[0.2, 0.6, 1]}
        />
        <div className="hero-title">
          <h1>AI Coding Assistant</h1>
        </div>
      </div>
      <div className="ui-layer">
        <CodeAssistant />
      </div>
    </div>
  )
}

export default App