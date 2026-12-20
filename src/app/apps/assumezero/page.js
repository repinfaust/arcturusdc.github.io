import Link from 'next/link';
import { ActionLink, Landing, Section, Steps } from './landing';
import styles from './landing.module.css';

const title = 'AssumeZero · Practise checking the feed';
const description = 'TruthNet is a browser game about checking evidence and deciding what to believe. Try the English prototype or explore the Ukrainian edition.';

export const metadata = {
  metadataBase: new URL('https://www.arcturusdc.com'),
  title,
  description,
  alternates: { canonical: '/apps/assumezero' },
  openGraph: { title, description, url: '/apps/assumezero' },
  twitter: { card: 'summary', title, description },
};

export default function AssumeZeroPage() {
  return (
    <Landing
      edition="english"
      eyebrow="TruthNet · A media literacy game"
      title={<>Before you believe it, <em>check it.</em></>}
      lead="AssumeZero gives children a fictional feed to practise on. Check where a claim came from, weigh the evidence, and say when there isn’t enough to decide."
      actions={<>
        <ActionLink href="/apps/assumezero/play">Play TruthNet <span aria-hidden="true">↗</span></ActionLink>
        <ActionLink href="#educators" secondary>For educators</ActionLink>
      </>}
    >
      <Section id="how-to-play" eyebrow="The game" title="A post, a source, a decision.">
        <Steps items={[
          ['Read the claim', 'Work out what the post is actually saying. A real photo can be paired with a misleading caption. An excited post can tell the truth.'],
          ['Check the source', 'Where a source check is available, open it before you answer. A date, an original result, or a missing source can change what you know.'],
          ['Make the call', 'Choose REAL, FAKE or CAN’T TELL, then read the reveal. CAN’T TELL is the right call when the available evidence can’t settle the claim.'],
        ]} />
      </Section>

      <Section id="inside-the-game" title="What you’ll practise">
        <div className={styles.split}>
          <div className={styles.prose}>
            <p>Across 20 fictional posts, practise checking dates, tracing a claim to its source and recognising when the evidence is too thin to make a call.</p>
            <p>Creator Mode lets you turn an ordinary photo into a clickbait post and see how the framing changes. Play again and Day 2 replay the feed without the opening and closing checks.</p>
          </div>
          <aside className={styles.callout}>
            <h3>Three before. Three after.</h3>
            <p>The first run starts with three unfamiliar posts and ends with three different ones. Players can check sources on both sets. The comparison shows how they answered those six posts and gives educators a starting point for discussion.</p>
          </aside>
        </div>
      </Section>

      <Section id="educators" eyebrow="For educators" title="Try it. Tell us what pupils make of it.">
        <div className={styles.split}>
          <div className={styles.prose}>
            <p>TruthNet is a free browser prototype informed by media literacy research on prebunking. Early family playtests helped shape the game. Its effect on learning is still being evaluated.</p>
            <p>We’d like to hear from teachers and PSHE leads interested in reviewing the game or discussing a school pilot. We’re also open to conversations with children’s game artists and potential funding partners.</p>
            <ActionLink href="/contact" secondary>Get in touch</ActionLink>
          </div>
          <aside className={styles.callout}>
            <h3>Little Fibbing</h3>
            <p>The original village prototype is still playable. Follow the rumours and see how the idea began.</p>
            <Link className={styles.textLink} href="/apps/assumezero/littlefibbing">Visit Little Fibbing <span aria-hidden="true">↗</span></Link>
          </aside>
        </div>
      </Section>
    </Landing>
  );
}
