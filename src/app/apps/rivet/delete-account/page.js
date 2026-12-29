import Link from 'next/link';
import Policy from '../Policy';

export const metadata = {
  title: 'Ask Rivet — Delete account or data',
  description: 'Remove saved contacts, your AI choice, usage counts and your anonymous account in Ask Rivet.',
};

export default function DeleteAccount() {
  return (
    <Policy title="Delete account or data">
      <p>Use the phone you tested Ask Rivet on. Connect to the internet and keep the app installed until you see the deletion confirmation.</p>
      <ol>
        <li>Open Ask Rivet and go to Home.</li>
        <li>Tap <strong>About and privacy</strong> at the bottom.</li>
        <li>Under <strong>Your choices</strong>, tap <strong>Delete everything</strong>. Deletion starts straight away.</li>
        <li>Wait for the message confirming deletion.</li>
      </ol>
      <h2>What gets deleted?</h2>
      <p>Ask Rivet clears the Home draft, saved trusted contacts, age group and AI choice on this phone first. It then asks the server to remove the usage and report counts linked to your anonymous account and delete that account. Using the AI again creates a new anonymous account.</p>
      <h2>If the connection drops</h2>
      <p>Your phone may already have cleared its copy. Reconnect and tap <strong>Delete everything</strong> again on the same phone. If you’ve lost access or the error continues, email us below. We use anonymous accounts, so an email address alone can’t identify your installation.</p>
      <h2>What stays elsewhere?</h2>
      <p>Our daily and monthly totals have no account ID, so they stay. Copies you shared through another app stay with that app and its recipients.</p>
      <p>Google can take up to 180 days to clear its backups. OpenAI may still have what it was sent, normally for up to 30 days, but it can be longer. We cannot find that to delete it, because we never send OpenAI an ID for you. Read the <Link href="/apps/rivet/privacy-policy">privacy policy</Link>.</p>
      <h2>Just want to turn off AI?</h2>
      <p>Choose <strong>Turn off AI</strong> on the same screen. This keeps your saved contacts and asks for permission again before sending another question.</p>
    </Policy>
  );
}
