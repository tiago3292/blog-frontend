import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter> {/* envolve toda a aplicação e fica "escutando"
    a URL do navegador. Quando a URL muda, ele decide qual componente exibir.
    É como um gerenciador de rotas */}
      <App />
    </BrowserRouter>
  </StrictMode>,
)
