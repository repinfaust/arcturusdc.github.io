import Link from 'next/link';
import Policy from '../Policy';

export const metadata = {
  title: 'Ask Rivet — Terms of use',
  description: 'Who can use the test build of Ask Rivet, what to use for testing and how to report a problem.',
};

export default function Terms() {
  return (
    <Policy title="Terms of use">
      <p>These terms cover the private test build of Ask Rivet supplied by Arcturus Digital Consulting for iOS and Android. By using the build you agree to these terms.</p>
      <h2>Who can take part?</h2>
      <p>You must be 18 or older and invited to test Ask Rivet. Keep the build and any installation links to yourself. Ask Rivet is being designed for UK teenagers, and under-18s cannot take part in this test.</p>
      <h2>Use made-up examples only</h2>
      <p>Invent the questions, conversations and messages you try. Keep real chats, names, contact details, passwords, bank details and personal experiences out of the test. Use fictional details for trusted contacts too.</p>
      <p>Use Ask Rivet for the agreed tests. Avoid contacting real people or emergency services during a simulation. Don’t use the app to target anyone, interfere with the service or bypass its limits.</p>
      <h2>Check the answers</h2>
      <p>Ask Rivet can misunderstand a message, miss danger or give an inaccurate answer. Its safety guidance is still in draft. Check important facts with a reliable source before acting. Nobody monitors the conversation or responds to emergencies. If you need urgent help, contact local emergency services directly.</p>
      <h2>Feedback and availability</h2>
      <p>Choose “Something wrong with this answer?” to report a problem by category. We may change features, limit requests or end access during testing. You can stop at any time.</p>
      <p>Read the <Link href="/apps/rivet/privacy-policy">privacy policy</Link> for details about AI processing and <Link href="/apps/rivet/delete-account">delete your data</Link> before removing the app.</p>
    </Policy>
  );
}
