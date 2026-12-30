import { useEffect, useRef, useState } from 'react'
import Ilustracao from './Ilustracao.jsx'
import { comParametros } from './checkout.js'
import { config } from './config.js'

const NUMEROS = [[15, 'PDFs'], [33, 'textos'], [144, 'questões']]

const PASSOS = [
  ['Ler', 'O texto inteiro, uma vez.', 'bg-sol'],
  ['Marcar', 'A parte que responde.', 'bg-coral-claro'],
  ['Provar', 'Com o número da linha.', 'bg-mar-claro'],
  ['Responder', 'Com frase completa.', 'bg-lilas'],
]

const PAGINAS = [
  ['cartaz', 'Cartaz com os 4 passos', '-5deg'],
  ['ficha', 'Ficha de interpretação do 4º ano', '5deg'],
  ['simulado', 'Página do simulado final', '-5deg'],
  ['plano', 'Plano de reforço de 8 semanas', '5deg'],
]

const MODULOS = [
  ['Módulo 1: Comece hoje', 'Guia do método, diagnóstico de 15 minutos, primeiras fichas, cartazes e aula pronta de 50 minutos.', 'bg-sol'],
  ['Módulo 2: Fichas', 'Informação no texto, ideia principal, inferência, fato ou opinião e gêneros. Uma ficha para cada ano.', 'bg-coral-claro'],
  ['Módulo 3: Avançar', 'Plano de 8 semanas, banco de textos, treino de enunciado, simulado e acompanhamento.', 'bg-mar-claro'],
]

const PERGUNTAS = [
  ['Como recebo o material?', 'Você recebe o acesso por e-mail depois que o pagamento é aprovado.'],
  ['Posso imprimir em preto e branco?', 'Sim. Todas as páginas são em A4 e funcionam sem cor.'],
  ['Serve para pais?', 'Serve. O guia explica o método passo a passo, e o gabarito ajuda na correção.'],
  ['Vou receber algo pelo correio?', 'Não. O kit é digital, em PDF.'],
]

function Comprar({ children, className = '' }) {
  const url = config.checkoutUrl
  const [href, setHref] = useState(url || '#oferta')
  useEffect(() => {
    if (url && location.search) setHref(comParametros(url, location.search))
  }, [url])
  return (
    <a
      href={href}
      onClick={url ? (e) => { e.currentTarget.href = comParametros(url, location.search) } : undefined}
      className={`block rounded-2xl px-5 py-4 text-center font-titulo text-[21px] leading-tight font-bold transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none ${className}`}
    >
      {children}
    </a>
  )
}

function Secao({ titulo, className = '', lado = false, children }) {
  return (
    <section className={`adiar px-5 py-13 md:py-20 ${className}`}>
      <div className={`mx-auto max-w-[1040px] ${lado ? 'md:grid md:grid-cols-[1fr_2fr] md:gap-10' : ''}`}>
        <h2 className="mb-6 text-[34px] leading-[1.05] md:text-[42px]">{titulo}</h2>
        {children}
      </div>
    </section>
  )
}

/* O HTML já traz o número final. A contagem só roda quando ele entra na tela. */
function Numero({ valor }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let quadro
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      obs.disconnect()
      let inicio
      const passo = (t) => {
        inicio ??= t
        const p = Math.min((t - inicio) / 900, 1)
        el.textContent = Math.round(valor * (1 - (1 - p) ** 3))
        if (p < 1) quadro = requestAnimationFrame(passo)
      }
      quadro = requestAnimationFrame(passo)
    }, { threshold: 0.6 })
    obs.observe(el)
    return () => { obs.disconnect(); cancelAnimationFrame(quadro); el.textContent = valor }
  }, [valor])
  return <span ref={ref} aria-hidden="true" className="block font-titulo text-[46px] leading-none font-extrabold tabular-nums md:text-6xl">{valor}</span>
}

function Galeria() {
  const [aberta, setAberta] = useState(null)
  const dialogo = useRef(null)
  const abrir = (p) => { setAberta(p); dialogo.current.showModal() }
  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
        {PAGINAS.map((p) => (
          <button key={p[0]} type="button" onClick={() => abrir(p)} aria-label={`Ampliar: ${p[1]}`} style={{ '--giro': p[2] }} className="surge-giro group text-left">
            <div className="rounded-xl bg-white p-1.5 shadow-[0_8px_20px_rgb(0_0_0/.25)] transition-transform duration-200 group-hover:scale-[1.03]">
              <img
                src={`./img/${p[0]}-480.webp`}
                srcSet={`./img/${p[0]}-240.webp 240w, ./img/${p[0]}-480.webp 480w`}
                sizes="(min-width: 768px) 240px, 45vw"
                width="480" height="679" loading="lazy" decoding="async" alt={p[1]}
                className="block h-auto w-full rounded-[7px]"
              />
            </div>
          </button>
        ))}
      </div>
      <p className="mt-4 text-base text-white/90">Toque em uma página para ampliar.</p>
      <dialog ref={dialogo} aria-label={aberta?.[1]} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close() }} onClose={() => setAberta(null)} className="m-auto max-h-[94dvh] w-[min(94vw,680px)] overflow-auto rounded-2xl bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-tinta/10 bg-white/95 px-4 py-2.5 backdrop-blur-xs">
          <p className="truncate font-titulo text-base font-bold text-tinta">{aberta?.[1]}</p>
          <button type="button" onClick={() => dialogo.current.close()} className="shrink-0 rounded-xl bg-tinta px-4 py-2 text-sm font-extrabold text-white">Fechar</button>
        </div>
        {aberta && <img src={`./img/${aberta[0]}-1000.webp`} width="1000" height="1414" decoding="async" alt={aberta[1]} className="block h-auto w-full" />}
      </dialog>
    </>
  )
}

/* Botão fixo no celular: aparece depois do topo e some quando a oferta está na tela. */
function BarraCompra({ topo, oferta }) {
  const [visivel, setVisivel] = useState(false)
  useEffect(() => {
    const mql = matchMedia('(min-width: 768px)')
    let obs
    const iniciar = () => {
      obs?.disconnect()
      if (mql.matches) { setVisivel(false); return }
      const naTela = new Map([[topo.current, true], [oferta.current, false]])
      obs = new IntersectionObserver((es) => {
        es.forEach((e) => naTela.set(e.target, e.isIntersecting))
        setVisivel(![...naTela.values()].some(Boolean))
      })
      naTela.forEach((_, el) => obs.observe(el))
    }
    iniciar()
    mql.addEventListener('change', iniciar)
    return () => { obs?.disconnect(); mql.removeEventListener('change', iniciar) }
  }, [topo, oferta])
  return (
    <div inert={!visivel} className={`fixed inset-x-0 bottom-0 z-10 bg-white px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-[0_-2px_14px_rgb(43_27_77/.18)] transition-transform duration-300 md:hidden ${visivel ? '' : 'translate-y-[120%]'}`}>
      <Comprar className="bg-tinta text-white">Quero o kit por {config.preco}</Comprar>
    </div>
  )
}

export default function App() {
  const topo = useRef(null)
  const oferta = useRef(null)
  return (
    <>
      <header ref={topo} className="overflow-hidden bg-sol px-5 pt-7">
        <div className="mx-auto grid max-w-[1040px] items-end gap-5 md:grid-cols-2 md:gap-10">
          <div className="pb-4 md:self-center md:pb-10">
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <p className="inline-flex items-center gap-2 font-titulo text-[22px] font-extrabold">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 shrink-0"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" strokeWidth="2.8" /><path d="M15 15l5 5" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" /></svg>
                Pista no Texto
              </p>
              <span className="rounded-full bg-tinta/10 px-3 py-0.5 text-sm font-extrabold">3º ao 5º ano • PDF</span>
            </div>
            <h1 className="animate-entrar text-[clamp(33px,10.3vw,46px)] leading-[1.02] md:text-[clamp(40px,5vw,56px)]">Chega de resposta no chute!</h1>
            <p className="mt-4 mb-6 animate-entrar text-[19px] [animation-delay:.08s]">Fichas, aula pronta, cartazes e simulado para o aluno do 3º ao 5º ano achar a resposta no texto.</p>
            <div className="max-w-[380px] animate-entrar [animation-delay:.16s]">
              <Comprar className="bg-tinta text-white shadow-[0_4px_0_rgb(43_27_77/.28)]">Quero o kit por {config.preco}</Comprar>
            </div>
          </div>
          <Ilustracao />
        </div>
      </header>

      <main>
        <section aria-label="O kit em números" className="bg-coral px-5 py-7">
          <div className="mx-auto grid max-w-[1040px] grid-cols-3 divide-x divide-tinta/15 text-center leading-tight font-extrabold">
            {NUMEROS.map(([n, t]) => <p key={t} className="px-2"><Numero valor={n} /><span className="sr-only">{n} </span>{t}</p>)}
          </div>
        </section>

        <Secao titulo="4 passos para achar a pista">
          <ol className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {PASSOS.map(([t, d, cor], i) => (
              <li key={t} className={`surge rounded-2xl border-2 border-tinta/10 p-4 shadow-[0_4px_0_rgb(43_27_77/.08)] md:p-5 ${cor}`}>
                <span aria-hidden="true" className="mb-3 inline-flex size-10 items-center justify-center rounded-full bg-white/75 font-titulo text-[22px] leading-none font-extrabold">{i + 1}</span>
                <h3 className="text-[23px] leading-tight">{t}</h3>
                <p className="mt-1.5">{d}</p>
              </li>
            ))}
          </ol>
        </Secao>

        <Secao titulo="Espie o kit por dentro" className="bg-mar text-white"><Galeria /></Secao>

        <Secao titulo="Tudo o que você recebe">
          <div className="grid gap-5 md:grid-cols-3 md:gap-6">
            {MODULOS.map(([t, d, cor]) => (
              <div key={t} className="surge rounded-2xl border-2 border-tinta/10 bg-lilas-claro/45 p-5 md:p-6">
                <h3 className={`mb-3 inline-block rounded-[10px] px-3 py-1 text-[21px] leading-snug ${cor}`}>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </Secao>

        <section id="oferta" ref={oferta} className="bg-tinta px-5 py-14 text-center text-white md:py-20">
          <div className="mx-auto max-w-[480px] rounded-3xl border-2 border-white/12 bg-white/5 px-6 py-9 md:px-10 md:py-11">
            <p className="mb-3 inline-block rounded-full bg-white/10 px-3.5 py-1 text-sm font-extrabold text-sol">Acesso imediato em PDF</p>
            <h2 className="text-[32px] leading-tight md:text-[42px]">Leve o kit completo</h2>
            <p className="surge mt-1 font-titulo text-[74px] leading-[1.1] font-extrabold text-sol">{config.preco}</p>
            <p className="mb-6 text-white/90">Pagamento único, no Pix ou no cartão.</p>
            <div className="animate-pulso"><Comprar className="bg-sol text-tinta shadow-[0_4px_0_#c98a00]">Comprar agora</Comprar></div>
            <p className="mt-6 rounded-xl bg-white/8 px-4 py-3 text-base text-white/95"><strong className="font-extrabold text-sol">Garantia de 7 dias.</strong> Se o material não servir para você, peça o reembolso.</p>
          </div>
        </section>

        <Secao titulo="Perguntas frequentes" lado>
          <div className="space-y-2.5">
            {PERGUNTAS.map(([p, r], i) => (
              <details key={p} open={i === 0} className="group rounded-[14px] border border-tinta/8 bg-lilas-claro px-4.5 transition-colors hover:bg-lilas/35 open:bg-lilas/30">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-3.5 font-extrabold">
                  {p}
                  <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-180"><path d="M4 7l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </summary>
                <p className="pb-4">{r}</p>
              </details>
            ))}
          </div>
        </Secao>
      </main>

      <footer className="bg-sol px-5 pt-8 pb-28 text-center text-sm leading-relaxed text-tinta md:py-10">
        <div className="mx-auto max-w-[680px] space-y-2 text-balance">
          <p className="font-titulo text-lg font-extrabold">Pista no Texto</p>
          <p className="font-bold">
            Suporte:{' '}
            {config.email ? (
              <a href={`mailto:${config.email}`} className="underline decoration-tinta/40 underline-offset-2 hover:decoration-tinta">
                {config.email}
              </a>
            ) : '[SEU E-MAIL]'}
          </p>
          <p className="text-tinta/85">{config.vendedor || '[NOME EMPRESARIAL, CNPJ E ENDEREÇO]'}</p>
          <p className="pt-1 text-xs text-tinta/75">Este site não faz parte do Facebook nem da Meta.</p>
        </div>
      </footer>

      <BarraCompra topo={topo} oferta={oferta} />
    </>
  )
}
