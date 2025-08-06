import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Product from './components/Product'
import './index.css'; // Importa o App.css

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Product />
  </StrictMode>,
)