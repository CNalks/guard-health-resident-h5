import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import { DemoStateProvider } from './state/DemoState'
import './styles.css'

ReactDOM.createRoot(document.getElementById('app') as HTMLElement).render(
  <React.StrictMode>
    <HashRouter>
      <DemoStateProvider>
        <App />
      </DemoStateProvider>
    </HashRouter>
  </React.StrictMode>,
)

