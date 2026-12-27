import MLBClient from './MLBClient';

export const metadata = {
  title: 'MLB Line-Movement Study | STEa',
  description:
    'MLB totals research. Compare the opening market with prices two hours before first pitch and monitor collection while forward results stay hidden.',
  robots: { index: false, follow: false },
};

export default function MLBStudyPage() {
  return <MLBClient />;
}
