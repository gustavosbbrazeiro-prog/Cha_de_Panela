import { SiteFooter } from '../../components/layout/SiteFooter'
import { SiteHeader } from '../../components/layout/SiteHeader'
import { EventSection } from '../../components/home/EventSection'
import { GiftPreviewSection } from '../../components/home/GiftPreviewSection'
import { HeroSection } from '../../components/home/HeroSection'
import { StorySection } from '../../components/home/StorySection'
import { demoContent } from '../../data/demo-content'

export function HomePage() {
  const { couple, heroImage, storyImages, gifts } = demoContent

  return (
    <>
      <SiteHeader initials={couple.initials} />
      <main>
        <HeroSection coupleName={couple.name} eventDate={couple.eventDate} image={heroImage} />
        <StorySection coupleName={couple.name} story={couple.story} images={storyImages} />
        <EventSection
          date={couple.eventDate}
          time={couple.eventTime}
          location={couple.eventLocation}
          address={couple.eventAddress}
        />
        <GiftPreviewSection gifts={gifts} />
        <section className="closing-note" aria-label="Mensagem de agradecimento">
          <span aria-hidden="true">✳</span>
          <p>Mais do que presentes, estamos celebrando o início de uma vida juntos.</p>
          <span aria-hidden="true">♡</span>
        </section>
      </main>
      <SiteFooter coupleName={couple.name} initials={couple.initials} />
    </>
  )
}
