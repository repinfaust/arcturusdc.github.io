import s from './rivet.module.css';

export default function Policy({ title, children }) {
  return (
    <>
      <div className={s.yellow}>
        <div className={s.paper}>
          <strong className={s.tag}>Private test · 27 December 2026</strong>
          <h1>{title}</h1>
        </div>
      </div>
      <article className={s.paper}>
        {children}
        <h2>Contact Arcturus Digital Consulting</h2>
        <p>Email <a href="mailto:help@arcturusdc.com">help@arcturusdc.com</a> with Ask Rivet in the subject. Leave out private messages, passwords, codes and anyone else’s details.</p>
      </article>
    </>
  );
}
