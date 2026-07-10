import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

// App shell font (Inter Variable — see docs/BUILD_PLAN.md § App design language)
import '@fontsource-variable/inter/index.css'

// Resume template fonts (docs/TEMPLATES.md § Fonts to install) — loaded once here so every
// template can reference these families immediately, whether previewed or printed.
import '@fontsource-variable/source-serif-4/index.css'
import '@fontsource-variable/space-grotesk/index.css'
import '@fontsource-variable/nunito-sans/index.css'
import '@fontsource-variable/fraunces/index.css'
import '@fontsource-variable/libre-franklin/index.css'
import '@fontsource-variable/newsreader/index.css'
import '@fontsource-variable/archivo/index.css'
import '@fontsource-variable/source-sans-3/index.css'
import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-sans/500.css'
import '@fontsource/ibm-plex-sans/600.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'

import './styles/app.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
