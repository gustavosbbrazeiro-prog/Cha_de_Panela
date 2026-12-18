# Nosso Chá de Panela

Etapa 1 de um site personalizado para celebrar um novo lar. Esta primeira entrega monta a estrutura frontend e uma página inicial responsiva com conteúdo **demonstrativo**.

## Tecnologias

- React e TypeScript
- Vite para desenvolvimento e build
- Tailwind CSS 4 com integração oficial para Vite

## Executar localmente

Requer Node.js 20.19+ (ou 22.12+).

```bash
npm install
npm run dev
```

O Vite mostrará o endereço local no terminal. Para gerar a versão estática de produção, use `npm run build`.

## Estrutura

```text
src/
  app/                 composição da aplicação
  components/
    home/              seções da página inicial
    layout/            cabeçalho e rodapé
    ui/                componentes reutilizáveis
  data/                conteúdo demonstrativo tipado
  pages/home/          página inicial
  styles/              tokens visuais e estilos globais
```

O conteúdo temporário fica em `src/data/demo-content.ts`. Troque nomes, história, data, local e imagens antes de compartilhar o site.

## Integrações

- **GitHub:** repositório conectado `gustavosbbrazeiro-prog/Cha_de_Panela`.
- **Firebase:** o projeto foi criado, mas esta Etapa 1 ainda não conecta Authentication, Firestore ou Storage. Nenhuma credencial deve ser colocada no código-fonte; a integração ficará para as etapas de autenticação e persistência.
- **Figma:** a conta está conectada. Não foi fornecido um link de arquivo ou frame para orientar esta implementação, então o visual segue a paleta e as diretrizes do briefing.

## Escopo desta etapa

**Funcional nesta entrega:** navegação responsiva por âncoras, apresentação da história, informações ilustrativas do evento e prévia visual de presentes demonstrativos.

**Ainda não implementado:** login, carrinho, reservas, catálogo completo, painel administrativo, edição de conteúdo, persistência Firebase e upload de fotos. As ações de reserva e compra não são simuladas.

## Próxima etapa

Etapa 2: transformar a prévia de presentes em catálogo, com categorias, busca, filtros e detalhes dos produtos.
