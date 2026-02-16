import { PremiumLayout } from '../../components/PremiumLayout';

export default function Architecture() {
  return (
    <PremiumLayout
      stepNumber={3}
      stepTitle="Architecture"
      contextHeader="Step 3: System Architecture"
      buildPanelContent="// AI Resume Builder - Architecture Design\n// TODO: Add Lovable prompt here"
    >
      <h1>03 — Architecture</h1>
      <p>Design the high-level system architecture.</p>
      <div style={{ marginTop: '24px', padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
        <h3>Instructions:</h3>
        <ul>
          <li>Define system components</li>
          <li>Plan data flow</li>
          <li>Choose tech stack</li>
        </ul>
      </div>
    </PremiumLayout>
  );
}
