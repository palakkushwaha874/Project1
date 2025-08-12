import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import UsestateEx from './Hooks/UsestateEx.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <UsestateEx/>
  </StrictMode>,
)
