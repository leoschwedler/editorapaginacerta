// Pixel da Meta só com PageView, carregado depois que a página já apareceu.
export function iniciarPixel(id) {
  if (!id || window.fbq) return
  const carregar = () => {
    const f = (window.fbq = function () {
      f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments)
    })
    window._fbq = f
    f.push = f
    f.loaded = true
    f.version = '2.0'
    f.queue = []
    const s = document.createElement('script')
    s.async = true
    s.src = 'https://connect.facebook.net/en_US/fbevents.js'
    document.head.append(s)
    // Sem isto o pixel envia eventos automáticos de clique em botão.
    f('set', 'autoConfig', false, id)
    f('init', id)
    f('track', 'PageView')
  }
  'requestIdleCallback' in window ? requestIdleCallback(carregar, { timeout: 1500 }) : setTimeout(carregar, 300)
}
