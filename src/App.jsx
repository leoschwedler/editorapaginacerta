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
  return (
    <a
      href={url || '#oferta'}
      onClick={url ? (e) => { e.currentTarget.href = comParametros(url, location.search) } : undefined}
      className={`block rounded-2xl px-5 py-4 text-center font-titulo text-[21px] leading-tight font-bold transition-transform duration-150 hover:-translate-y-0.5 active:scale-[.97] ${className}`}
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
          <button key={p[0]} type="button" onClick={() => abrir(p)} aria-label={`Ampliar: ${p[1]}`} style={{ '--giro': p[2] }} className="surge-giro">
            <img
              src={`./img/${p[0]}-480.webp`}
              srcSet={`./img/${p[0]}-240.webp 240w, ./img/${p[0]}-480.webp 480w`}
              sizes="(min-width: 768px) 240px, 45vw"
              width="480" height="679" loading="lazy" decoding="async" alt={p[1]}
              className="block h-auto w-full rounded-[10px] transition-transform duration-200 hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>
      <p className="mt-4 text-base">Toque em uma página para ampliar.</p>
      <dialog ref={dialogo} aria-label={aberta?.[1]} onClick={() => dialogo.current.close()} onClose={() => setAberta(null)} className="m-auto max-h-[94dvh] w-[min(94vw,680px)] overflow-auto rounded-xl bg-white">
        <button type="button" className="sticky top-0 float-right m-2 rounded-xl bg-tinta px-4 py-3 text-base font-extrabold text-white">Fechar</button>
        {aberta && <img src={`./img/${aberta[0]}-1000.webp`} width="1000" height="1414" alt={aberta[1]} className="block h-auto w-full" />}
      </dialog>
    </>
  )
}

/* Botão fixo no celular: aparece depois do topo e some quando a oferta está na tela. */
function BarraCompra({ topo, oferta }) {
  const [visivel, setVisivel] = useState(false)
  useEffect(() => {
    const naTela = new Map([[topo.current, true], [oferta.current, false]])
    const obs = new IntersectionObserver((es) => {
      es.forEach((e) => naTela.set(e.target, e.isIntersecting))
      setVisivel(![...naTela.values()].some(Boolean))
    })
    naTela.forEach((_, el) => obs.observe(el))
    return () => obs.disconnect()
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
            <p className="mb-5 font-titulo text-[22px] font-extrabold">Pista no Texto</p>
            <h1 className="animate-entrar text-[clamp(33px,10.3vw,46px)] leading-[1.02] md:text-[clamp(40px,5vw,56px)]">Chega de resposta no chute!</h1>
            <p className="mt-4 mb-6 animate-entrar text-[19px] [animation-delay:.08s]">Fichas, aula pronta, cartazes e simulado para o aluno do 3º ao 5º ano achar a resposta no texto.</p>
            <div className="max-w-[380px] animate-entrar [animation-delay:.16s]">
              <Comprar className="bg-tinta text-white">Quero o kit por {config.preco}</Comprar>
            </div>
          </div>
          <Ilustracao />
        </div>
      </header>

      <main>
        <section aria-label="O kit em números" className="bg-coral px-5 py-7">
          <div className="mx-auto grid max-w-[1040px] grid-cols-3 gap-2 text-center leading-tight font-extrabold">
            {NUMEROS.map(([n, t]) => <p key={t}><Numero valor={n} /><span className="sr-only">{n} </span>{t}</p>)}
          </div>
        </section>

        <Secao titulo="4 passos para achar a pista">
          <ol className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {PASSOS.map(([t, d, cor], i) => (
              <li key={t} className={`surge rounded-2xl p-4 md:p-5 ${cor}`}>
                <span aria-hidden="true" className="font-titulo text-[40px] leading-none font-extrabold">{i + 1}</span>
                <h3 className="text-[23px] leading-tight">{t}</h3>
                <p className="mt-1.5">{d}</p>
              </li>
            ))}
          </ol>
        </Secao>

        <Secao titulo="Espie o kit por dentro" className="bg-mar text-white"><Galeria /></Secao>

        <Secao titulo="Tudo o que você recebe">
          <div className="grid gap-7 md:grid-cols-3">
            {MODULOS.map(([t, d, cor]) => (
              <div key={t} className="surge">
                <h3 className={`mb-2 inline-block rounded-[10px] px-3 py-1 text-[22px] leading-snug ${cor}`}>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </Secao>

        <section id="oferta" ref={oferta} className="bg-tinta px-5 py-14 text-center text-white md:py-20">
          <div className="mx-auto max-w-[480px]">
            <h2 className="text-[32px] leading-tight md:text-[42px]">Leve o kit completo</h2>
            <p className="surge font-titulo text-[74px] leading-[1.15] font-extrabold text-sol">{config.preco}</p>
            <p className="mb-6">Pagamento único, no Pix ou no cartão.</p>
            <div className="animate-pulso"><Comprar className="bg-sol text-tinta">Comprar agora</Comprar></div>
            <p className="mt-5"><strong className="font-extrabold">Garantia de 7 dias.</strong> Se o material não servir para você, peça o reembolso.</p>
          </div>
        </section>

        <Secao titulo="Perguntas frequentes" lado>
          <div className="space-y-2.5">
            {PERGUNTAS.map(([p, r], i) => (
              <details key={p} open={i === 0} className="group rounded-[14px] bg-lilas-claro px-4.5">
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

      <footer className="bg-sol px-5 pt-7 pb-28 text-center text-base text-balance md:pb-7">
        <p>Pista no Texto. Suporte: {config.email || '[SEU E-MAIL]'}</p>
        <p>{config.vendedor || '[NOME EMPRESARIAL, CNPJ E ENDEREÇO]'}</p>
        <p>Este site não faz parte do Facebook nem da Meta.</p>
      </footer>

      <BarraCompra topo={topo} oferta={oferta} />
    </>
  )
}
