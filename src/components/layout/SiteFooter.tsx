type SiteFooterProps = {
  coupleName: string
  initials: string
}

export function SiteFooter({ coupleName, initials }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-footer__top section-wrap">
        <div className="site-footer__message">
          <span className="eyebrow">um convite feito com amor</span>
          <h2>Ter você com a gente<br /><em>é o melhor presente.</em></h2>
        </div>
        <a className="site-footer__top-link" href="#inicio" aria-label="Voltar ao início">Voltar ao início <span aria-hidden="true">↑</span></a>
      </div>
      <div className="site-footer__bottom section-wrap">
        <a className="brand brand--footer" href="#inicio">
          <span className="brand__mark" aria-hidden="true">{initials}</span>
          <span className="brand__name">nosso chá <i>de panela</i></span>
        </a>
        <p>Feito com carinho por {coupleName} <span aria-hidden="true">♡</span></p>
        <span className="site-footer__demo">Prévia · conteúdo demonstrativo</span>
      </div>
    </footer>
  )
}
