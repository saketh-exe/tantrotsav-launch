import './App.css'
import logo from './assets/Asset 2.png'
import SciFiBackground from './SciFibg'

function App() {
  return (
    <SciFiBackground>
      <div className="welcome-container">
        <div className="welcome-content">
          <img src={logo} alt="Logo" className="logo" />
          <p className="coming-soon">Coming Soon</p>
        </div>
      </div>
    </SciFiBackground>
  )
}

export default App
