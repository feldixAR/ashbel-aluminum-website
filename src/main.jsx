import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { clearLegacyMeasurement } from './clearLegacyMeasurement.js'

import { startSiteMeasurement } from './siteMeasurement.js'

clearLegacyMeasurement()
startSiteMeasurement()

hydrateRoot(
  document.getElementById('root'),
  <StrictMode>
    <App />
  </StrictMode>,
)
