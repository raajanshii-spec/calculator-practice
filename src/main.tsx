import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx';
import Calci from './components/Calculator.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Calci />
  </StrictMode>,
)
