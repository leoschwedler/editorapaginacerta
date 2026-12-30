# editorapaginacerta

Página de vendas do kit Pista no Texto. React + Vite + Tailwind CSS, mobile first.

## Antes de publicar

Edite `src/config.js`: link do checkout, ID do pixel, e-mail de suporte e dados do vendedor.

## Comandos

    npm install
    npm run dev      # abre em modo de edição
    npm run build    # gera a pasta dist
    npm run preview  # testa a pasta dist

Envie o conteúdo da pasta `dist` para a hospedagem (Netlify, Vercel, Cloudflare Pages ou HostGator).

## Como a página fica leve

- O HTML e o CSS saem prontos do build, então o conteúdo aparece antes do JavaScript.
- As animações usam só CSS (transform, opacity e traço de SVG). Nenhuma biblioteca de animação.
- Imagens em WebP, em três tamanhos, carregadas só quando chegam perto da tela.
- Fontes locais, em um arquivo por família.
- O pixel carrega quando o navegador fica livre e dispara só PageView.
- Quem pede menos movimento no aparelho vê a página sem animação.
