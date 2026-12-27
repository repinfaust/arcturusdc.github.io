'use client';

import { useState } from 'react';
import s from './rivet.module.css';

const questions = [
  'Why can’t I tickle myself?',
  'Is a hot dog a sandwich?',
  'What is the point of wasps?',
  'Why is space dark if it’s full of stars?',
  'Do fish know they’re wet?',
  'Who decided the order of the alphabet?',
];

export default function Examples() {
  const [index, setIndex] = useState(0);
  return (
    <div className={s.example}>
      <svg aria-hidden="true" viewBox="40 100 432 304" fill="currentColor">
        {[152, 360].map(x => <circle key={x} cx={x} cy="212" r="112" />)}
        <path d="M40 268H472V372L416 428H96L40 372Z M200 200H312V300H200Z" />
        {[152, 360].map(x => (
          <g key={x}>
            <circle cx={x} cy="204" r="70" fill="#ffc526" />
            <path d={`M${x-36} 204h72`} stroke="currentColor" strokeWidth="25"
              transform={`rotate(${90 * index} ${x} 204)`} />
            {[0, 35, 70].map(dx => <rect key={dx} x={x+dx-52} y="384" width="32" height="53" rx="16" />)}
          </g>
        ))}
        <path d="M116 336Q256 392 396 336" stroke="#ffc526" strokeWidth="16" fill="none" />
        <circle cx="114" cy="335" r="17" fill="#ffc526" /><circle cx="398" cy="335" r="17" fill="#ffc526" />
      </svg>
      <div className={s.question}>
        <strong>Rivet is currently wondering…</strong>
        <p aria-live="polite">{questions[index]}</p>
        <button type="button" onClick={() => setIndex((index + 1) % questions.length)}>
          Another question <span aria-hidden="true">↻</span>
        </button>
      </div>
    </div>
  );
}
