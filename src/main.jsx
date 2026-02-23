import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Ingreso } from './Ingreso.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Ingreso />
  </StrictMode>,
)
