import { ActionLink, Landing, Section, Steps } from '../landing';
import styles from '../landing.module.css';

const title = 'Перевірмо разом · AssumeZero Ukrainian edition';
const description = 'Explore Перевірмо разом, the illustrated Ukrainian edition of AssumeZero, available as a draft for adult review.';

export const metadata = {
  metadataBase: new URL('https://www.arcturusdc.com'),
  title,
  description,
  alternates: { canonical: '/apps/assumezero/ukrainian-edition' },
  openGraph: { title, description, url: '/apps/assumezero/ukrainian-edition' },
  twitter: { card: 'summary', title, description },
};

export default function UkrainianEditionPage() {
  return (
    <Landing
      edition="ukrainian"
      eyebrow="Ukrainian edition · Adult review draft"
      title={<span lang="uk">Перевірмо <em>разом.</em></span>}
      lead="Let’s check together. This illustrated edition uses everyday Ukrainian-language posts to practise finding clues, changing your mind and asking a trusted adult for help."
      actions={<>
        <ActionLink href="#adult-review">About the review draft <span aria-hidden="true">↓</span></ActionLink>
        <ActionLink href="/contact" secondary>Contact us</ActionLink>
      </>}
    >
      <Section id="how-it-plays" eyebrow="The game" title="Look at the post. See what the source says.">
        <Steps items={[
          ['Start with something familiar', 'Read an illustrated fictional post about everyday life and work out what it’s claiming.'],
          ['Find the relevant clue', 'Look for the original post, notice or date and decide what that source can tell you.'],
          ['Choose what the evidence supports', 'The evidence can support the claim, point the other way, or leave it open. Players can revise an answer, pause to ask an adult, skip a card or finish.'],
        ]} />
      </Section>

      <Section id="inside-the-edition" eyebrow="Inside the edition" title="Sixteen illustrated practice posts.">
        <div className={styles.prose}>
          <p>Two six-post exercises and four extra practice cards cover dates, original sources, and assumptions a picture can’t settle. There’s a short repair-the-post activity and two separate text-only assessment forms for adult review.</p>
        </div>
      </Section>

      <Section id="adult-review" eyebrow="Review status" title="Help us review the Ukrainian edition.">
        <div className={styles.split}>
          <div className={styles.prose}>
            <p>The Ukrainian edition is a draft for adults to review. We’d welcome feedback from Ukrainian-speaking educators on the wording, how the source checks read, and whether the examples feel familiar and appropriate.</p>
            <ActionLink href="/contact">Ask about adult review</ActionLink>
          </div>
          <aside className={styles.callout} lang="uk">
            <h3>Для дорослих</h3>
            <p>Це чернетка для дорослих. Будемо вдячні за відгуки про мову, зрозумілість підказок і доречність прикладів.</p>
          </aside>
        </div>
      </Section>
    </Landing>
  );
}
