import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Home } from './Home'
import { NavBar } from './navBar';




createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NavBar/>
    <Home/>
  </StrictMode>,
)
