import { StrictMode } from 'react'
import { renderToPipeableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { Writable } from 'node:stream'
import App from './App'
export { pages, notFoundMeta, metaFor } from './data/meta'
export { renderHead } from './lib/head'

export function render(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    let html = ''
    const sink = new Writable({
      write(chunk, _enc, cb) { html += chunk.toString(); cb() },
      final(cb) { resolve(html); cb() },
    })
    const stream = renderToPipeableStream(
      <StrictMode>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </StrictMode>,
      {
        onAllReady() { stream.pipe(sink) },
        onShellError: reject,
        onError(err) { reject(err) },
      },
    )
  })
}
