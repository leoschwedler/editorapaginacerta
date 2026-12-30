import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import { config } from './config.js'
import { iniciarPixel } from './pixel.js'
import './index.css'

const raiz = document.getElementById('root')
if (raiz.firstElementChild) hydrateRoot(raiz, <App />)
else createRoot(raiz).render(<App />)
iniciarPixel(config.pixelId)
