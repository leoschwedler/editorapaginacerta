// Leva utm_*, fbclid e outros parâmetros da página para o checkout,
// sem apagar os que o link do checkout já tem.
export function comParametros(url, busca) {
  try {
    const destino = new URL(url)
    for (const [k, v] of new URLSearchParams(busca)) {
      if (!destino.searchParams.has(k)) destino.searchParams.append(k, v)
    }
    return destino.href
  } catch {
    return url
  }
}
