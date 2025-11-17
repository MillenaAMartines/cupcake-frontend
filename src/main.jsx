import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Inicializar Mirage JS apenas em desenvolvimento
async function initMirage() {
  // if (import.meta.env.DEV) {
  //   const { makeServer } = await import('./server')
  //   return makeServer()
  // }
}

// Inicializar Mirage JS antes de renderizar a aplicação
// initMirage().then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
// })
