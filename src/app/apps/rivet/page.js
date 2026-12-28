import Link from 'next/link';
import Examples from './Examples';
import s from './rivet.module.css';

export const metadata = {
  title: 'Ask Rivet — Ask away',
  description: 'Explore Ask Rivet, an AI app in development for UK teenagers, from homework questions to making sense of messages.',
};

export default function Rivet() {
  return (
    <>
      <div className={s.yellow}>
        <div className={s.hero}>
          <div>
            <strong className={s.tag}>Private testing</strong>
            <h1>Ask<br />away.</h1>
            <p>Stuck on a sum? Unsure what a message means? Ask Rivet helps you work it out, one question at a time.</p>
            <Link className={s.action} href="#inside">Explore Ask Rivet <span aria-hidden="true">↓</span></Link>
          </div>
          <Examples />
        </div>
      </div>
      <div className={s.status}>Designed for ages 13–17 in the UK. Currently for invited adults using made-up examples only.</div>
      <section className={s.wrap} id="inside">
        <h2>What would you ask?</h2>
        {[
          ['Homework', '“Where did I go wrong with this fraction?”', 'Show Ask Rivet the step that tripped you up. Ask for a simpler explanation or a quick quiz.'],
          ['Ideas', '“How do we make a film with £5 and a dog?”', 'Give Ask Rivet a budget, a deadline or a very specific problem. Pick an idea and see where it goes.'],
          ['Advice', '“How do I say I want to leave the team?”', 'Talk through your options and find words that sound like you.'],
          ['Reply help', '“Why would someone ask me for a code?”', 'Paste a made-up message. See what the sender might want and which warning signs to look for.'],
        ].map(([label, question, detail]) => (
          <div className={s.row} key={label}>
            <h3>{label}</h3>
            <strong>{question}</strong>
            <p>{detail}</p>
          </div>
        ))}
      </section>
      <section className={s.dark}>
        <div className={s.wrap}>
          <h2>When a question needs a person</h2>
          <p>Ask Rivet checks the conversation before it answers. If it spots serious danger, it shows prepared guidance and ways to reach someone. The safeguarding wording is still under review.</p>
          <p>Get help includes guides and message templates that work with AI turned off. Nobody monitors the chat for emergencies. AI can miss warning signs and give wrong answers.</p>
          <Link href="/apps/rivet/privacy-policy">What happens to a question? →</Link>
        </div>
      </section>
    </>
  );
}
