import type { GiftPreview } from '../../data/demo-content'
import { SectionHeading } from '../ui/SectionHeading'

type GiftPreviewSectionProps = {
  gifts: GiftPreview[]
}

export function GiftPreviewSection({ gifts }: GiftPreviewSectionProps) {
  return (
    <section className="gifts section-wrap" id="presentes" aria-labelledby="gifts-title">
      <div className="gifts__heading-row">
        <SectionHeading
          titleId="gifts-title"
          eyebrow="um carinho para o nosso lar"
          title="Presentes que viram histórias."
          description="Cada pedacinho da nossa casa vai guardar um pouco do carinho de quem ajudou a construí-la."
        />
        <span className="gifts__heading-mark" aria-hidden="true">♡</span>
      </div>
      <div className="gift-grid">
        {gifts.map((gift, index) => (
          <article className="gift-card" key={gift.name}>
            <div className="gift-card__image">
              <img src={gift.image} alt={gift.imageAlt} loading="lazy" />
              <span className="gift-card__number">0{index + 1}</span>
              <span className="gift-card__demo">Exemplo</span>
            </div>
            <div className="gift-card__content">
              <span className="gift-card__category">{gift.category}</span>
              <h3>{gift.name}</h3>
              <span className="gift-card__price">{gift.price}<small> · estimativa</small></span>
            </div>
          </article>
        ))}
      </div>
      <div className="gifts__coming"><span className="gifts__coming-icon" aria-hidden="true">✳</span><p>A lista completa estará disponível em uma próxima etapa do projeto.</p></div>
    </section>
  )
}
