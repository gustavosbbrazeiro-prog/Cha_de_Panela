import { SectionHeading } from '../ui/SectionHeading'

type StorySectionProps = {
  coupleName: string
  story: string
  images: { src: string; alt: string }[]
}

export function StorySection({ coupleName, story, images }: StorySectionProps) {
  return (
    <section className="story section-wrap" id="historia" aria-labelledby="story-title">
      <div className="story__intro">
        <SectionHeading
          titleId="story-title"
          eyebrow="um pouco de nós"
          title="Nossa história, em capítulos leves."
          description="Dizem que as melhores histórias começam sem a gente perceber. A nossa foi assim — e continua sendo escrita, um dia de cada vez."
        />
        <div className="story__body">
          <p>{story}</p>
          <span className="story__signature">Com carinho, <i>{coupleName}</i></span>
        </div>
      </div>
      <div className="story__gallery" aria-label="Galeria demonstrativa do casal">
        {images.map((image, index) => (
          <figure className={`story__photo story__photo--${index + 1}`} key={image.src}>
            <img src={image.src} alt={image.alt} loading="lazy" />
          </figure>
        ))}
        <div className="story__gallery-note"><span>♡</span> nossos momentos favoritos</div>
      </div>
    </section>
  )
}
