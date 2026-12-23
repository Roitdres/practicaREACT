import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './index.css'
import './estilos.css'
import App from './App.jsx'
import UsuarioProvider from './context/UsuarioProvider.jsx'
//import App2 from './App2.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   
    <UsuarioProvider>
      <App />
    </UsuarioProvider>
  </StrictMode>,
)
