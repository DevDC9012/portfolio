import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import '@fontsource/crimson-pro/latin-400.css'
import '@fontsource/commissioner/latin-400.css'
import '@fontsource/commissioner/latin-500.css'
import '@fontsource/spline-sans-mono/latin-400.css'
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
