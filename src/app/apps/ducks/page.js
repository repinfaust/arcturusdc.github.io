import Image from 'next/image';
import s from './ducks.module.css';

export const metadata = { title: 'Ducks Crossing | ArcturusDC', description: 'A duck, a road, and traffic that really ought to have given way.' };

export default function Ducks() {
  return <main>
    <section className={s.hero}><div className={`${s.wrap} ${s.heroGrid}`}><div><span className={s.eyebrow}>A game of fowl play</span><h1>Make way<br/><em>for duck.</em></h1><p className={s.intro}>There’s a duck in the road. The traffic hasn’t quite worked out what that means yet.</p><a className={s.action} href="/apps/ducks-crossing">Play in your browser <span aria-hidden="true">↗</span></a><p className={s.note}>Mobile apps are in development: Duck Lane is planned to be free, with High Street and Town Hall available for a £1.99 one-time purchase.</p></div><div className={s.screen}><Image src="/img/ducks/gameplay.png" width={1440} height={3120} alt="A duck faces a line of cars on a country road in Ducks Crossing" priority /></div></div></section>
    <div className={s.marquee} aria-hidden="true">DUCKS CROSSING <span>✳</span> GIVE WAY <span>✳</span> DUCKS CROSSING</div>
    <section className={`${s.wrap} ${s.story}`}><div><span className={s.eyebrow}>The rules of the road</span><h2>Small duck.<br/>Big traffic.</h2></div><div><p>Waddle between lanes, collect seed and grow. Stop the vehicles you’re big enough to face, and get out of the way of the ones you’re not.</p><p>Fill the meter and send the ducklings charging. Meet the drivers, earn costumes and see what falls off next.</p></div></section>
    <section className={s.roads}><div className={s.wrap}><span className={s.eyebrow}>Out and about</span><h2>Three roads.<br/>A lot of traffic.</h2><div className={s.roadGrid}><article><span>01</span><h3>Duck Lane</h3><p>A quiet country road, until the duck gets there.</p></article><article><span>02</span><h3>High Street</h3><p>Shops, buses, pedestrians and a pizza delivery.</p></article><article><span>03</span><h3>Town Hall</h3><p>There’s a little more going on in town.</p></article></div></div></section>
  </main>;
}
