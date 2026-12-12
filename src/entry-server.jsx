import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

/** Рендерить сторінку в HTML під час збірки (див. scripts/prerender.mjs). */
export function render() {
  return renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
}

export { structuredData } from './data/schema.js'
export { llmsTxt } from './data/llms.js'
