// Depois do build: grava o HTML pronto e o CSS dentro do index.html.
// A página aparece antes do JavaScript carregar.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'

const { render } = await import('./.ssr/entry-server.js')
let html = readFileSync('dist/index.html', 'utf8')
html = html.replace(/<link rel="stylesheet"[^>]*href="\.\/(assets\/[^"]+\.css)"[^>]*>/, (_, css) => {
  const texto = readFileSync(`dist/${css}`, 'utf8').replaceAll('url(../', 'url(./').replaceAll('url(/', 'url(./')
  rmSync(`dist/${css}`)
  return `<style>${texto}</style>`
})
html = html.replace('<!--app-->', () => render())
writeFileSync('dist/index.html', html)
rmSync('.ssr', { recursive: true })
console.log(`index.html pronto: ${(html.length / 1024).toFixed(1)} KB`)
