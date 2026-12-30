export default function Ilustracao() {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label="Criança procurando uma pista no livro com uma lupa" className="mx-auto block w-full max-w-[480px]">
      <circle cx="200" cy="210" r="172" fill="#FFB01F" />
      <path d="M112 300C112 218 150 190 200 190S288 218 288 300Z" fill="#0F7C80" />
      <path d="M200 190C250 190 288 218 288 300H236C240 240 226 206 200 190Z" fill="#0A6266" />
      <rect x="182" y="164" width="36" height="42" rx="14" fill="#A8623B" />
      <ellipse cx="200" cy="126" rx="55" ry="58" fill="#C47A4C" />
      <path d="M142 130C130 58 176 44 204 48C250 46 274 84 257 134C252 108 236 96 214 98C186 102 160 98 142 130Z" fill="#2B1B4D" />
      <g className="eixo animate-piscar">
        <circle cx="181" cy="132" r="6" fill="#2B1B4D" />
        <circle cx="222" cy="132" r="6" fill="#2B1B4D" />
      </g>
      <path d="M185 156C194 166 209 166 217 156" fill="none" stroke="#2B1B4D" strokeWidth="5" strokeLinecap="round" />
      <path d="M30 222C90 202 150 210 200 236V300H30Z" fill="#fff" />
      <path d="M370 222C310 202 250 210 200 236V300H370Z" fill="#E9E4F5" />
      <g fill="none" stroke="#B9AED6" strokeWidth="6" strokeLinecap="round">
        <path d="M56 242C96 232 136 236 174 252M56 264C96 254 136 258 174 272M56 286C96 278 136 280 174 292" />
        <path d="M344 242C304 232 264 236 226 252M344 264C304 254 264 258 226 272M344 286C304 278 264 280 226 292" />
      </g>
      <path d="M56 264C96 254 136 258 174 272" fill="none" stroke="#F2553D" strokeWidth="11" strokeLinecap="round" strokeDasharray="130" className="animate-marcar" />
      <g className="animate-lupa">
        <path d="M252 168L281 220" stroke="#2B1B4D" strokeWidth="15" strokeLinecap="round" />
        <circle cx="279" cy="217" r="16" fill="#C47A4C" />
        <circle cx="228" cy="131" r="39" fill="#fff" fillOpacity=".38" stroke="#F2553D" strokeWidth="11" />
        <path d="M206 118C211 108 220 103 230 103" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  )
}
