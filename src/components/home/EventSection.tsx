import { SectionHeading } from '../ui/SectionHeading'

type EventSectionProps = {
  date: string
  time: string
  location: string
  address: string
}

export function EventSection({ date, time, location, address }: EventSectionProps) {
  return (
    <section className="event section-wrap" id="evento" aria-labelledby="event-title">
      <div className="event__content">
        <SectionHeading
          titleId="event-title"
          eyebrow="guarde essa data"
          title="Um encontro para celebrar."
          description="Estamos contando os dias para brindar esse novo começo ao lado de quem a gente ama."
        />
        <div className="event__details">
          <div className="event__detail">
            <span className="event__detail-icon" aria-hidden="true">01</span>
            <div><span className="detail-label">quando</span><strong>{date}</strong><span>{time}</span></div>
          </div>
          <div className="event__detail">
            <span className="event__detail-icon" aria-hidden="true">02</span>
            <div><span className="detail-label">onde</span><strong>{location}</strong><span>{address}</span></div>
          </div>
        </div>
        <div className="event__note"><span aria-hidden="true">✳</span> Informações ilustrativas para esta prévia.</div>
      </div>
      <div className="event__card" aria-label="Convite demonstrativo">
        <div className="event__card-inner">
          <span className="event__card-top">o começo de um lar</span>
          <div className="event__ornament" aria-hidden="true">❧</div>
          <p>Um chá, uma casa<br />e todo o nosso carinho.</p>
          <span className="event__card-rule" />
          <strong>{date}</strong>
          <span className="event__card-place">{location}</span>
          <span className="event__card-heart" aria-hidden="true">♡</span>
        </div>
      </div>
    </section>
  )
}
