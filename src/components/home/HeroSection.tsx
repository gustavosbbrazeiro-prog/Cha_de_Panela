type HeroSectionProps = {
  coupleName: string
  eventDate: string
  image: { src: string; alt: string }
}

export function HeroSection({ coupleName, eventDate, image }: HeroSectionProps) {
  return (
    <section className="hero section-wrap" id="inicio" aria-labelledby="hero-title">
      <div className="hero__copy">
        <span className="eyebrow hero__eyebrow"><span aria-hidden="true">✳</span> um novo capítulo começa aqui</span>
        <h1 id="hero-title">O amor também mora <em>nos detalhes.</em></h1>
        <p className="hero__intro">
          Estamos preparando nosso primeiro lar e queremos celebrar esse começo com as pessoas que fazem parte da nossa história.
        </p>
        <p className="hero__names">{coupleName}</p>
        <div className="hero__event-line">
          <span className="hero__line" />
          <span>{eventDate}</span>
        </div>
        <a className="button button--primary" href="#presentes">
          Conheça nossa lista <span className="button__arrow" aria-hidden="true">↗</span>
        </a>
        <div className="hero__footnote"><span aria-hidden="true">♡</span> Que bom ter você por perto.</div>
      </div>

      <div className="hero__visual">
        <div className="hero__image-frame">
          <img src={image.src} alt={image.alt} fetchPriority="high" />
        </div>
        <div className="hero__photo-caption">
          <span className="caption-dot" />
          <span>um dia para guardar</span>
          <span className="caption-script">com amor, sempre</span>
        </div>
        <div className="hero__stamp" aria-hidden="true">
          <span>CASA</span><b>♡</b><span>CHEIA</span>
        </div>
      </div>
      <a className="scroll-cue" href="#historia"><span /> role para conhecer nossa história</a>
    </section>
  )
}
