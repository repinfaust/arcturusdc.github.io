import Link from 'next/link';
import Policy from '../Policy';

export const metadata = {
  title: 'Ask Rivet — Privacy policy',
  description: 'What Ask Rivet sends to OpenAI, what stays on your phone and how to control your data during testing.',
};

export default function Privacy() {
  return (
    <Policy title="Privacy policy">
      <p>Arcturus Digital Consulting runs Ask Rivet. We’re testing it with adults using fictional examples. Please make up every detail, even when you paste a message.</p>
      <h2>Before you send a question</h2>
      <p>Ask Rivet asks permission to use AI. If you say yes, your question and up to six earlier messages and replies go to our server and then to OpenAI. When you check a message, we send the pasted words and any note you add. OpenAI checks for risks, writes answers and reviews them.</p>
      <p>You can choose <strong>Turn off AI</strong> in About and privacy. Ask Rivet will ask again before your next AI request. You can still open Get help and read the guides.</p>
      <h2>Who can see a chat?</h2>
      <p>Ask Rivet keeps the conversation in memory while it’s open. Leaving the chat ends it. We don’t save a transcript on the phone or our server. Anyone with access to the screen or monitoring software could see an open chat.</p>
      <p>OpenAI says its default API settings exclude training on your messages and allow safety logs to include content for up to 30 days. It may keep data longer in some circumstances. A person may review flagged content. We’re confirming the terms for Ask Rivet before allowing real messages. <a href="https://developers.openai.com/api/docs/guides/your-data">Read OpenAI’s data controls</a>.</p>
      <h2>What stays on the phone?</h2>
      <p>Ask Rivet saves your AI choice and the version of the words you agreed to. If those words change, it asks again. Names and numbers you add as trusted people stay on your phone. If you choose to share a draft, the app you select handles the copy.</p>
      <h2>What do we count?</h2>
      <p>Google Firebase gives your installation an anonymous account. We use its ID to count daily questions and reports and apply limits. We store the latest daily counts for that account in London. We also count results and report reasons by day without an account ID. Reporting sends the reason you select, with no conversation text.</p>
      <h2>Your choices</h2>
      <p>Read <Link href="/apps/rivet/delete-account">how to delete your data</Link>. You can also contact us to ask what we hold, request a correction or deletion, or raise a privacy concern. You can raise a complaint with the <a href="https://ico.org.uk/make-a-complaint/">Information Commissioner’s Office</a>.</p>
    </Policy>
  );
}
