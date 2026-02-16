import { PremiumLayout } from '../../components/PremiumLayout';

export default function HLD() {
  return (
    <PremiumLayout
      stepNumber={4}
      stepTitle="HLD"
      contextHeader="Step 4: High-Level Design"
      buildPanelContent="// AI Resume Builder - High-Level Design\n// TODO: Add Lovable prompt here"
    >
      <h1>04 — HLD</h1>
      <p>Create the high-level design document.</p>
      <div style={{ marginTop: '24px', padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
        <h3>Instructions:</h3>
        <ul>
          <li>Define modules and interfaces</li>
          <li>Plan API endpoints</li>
          <li>Design database schema</li>
        </ul>
      </div>
    </PremiumLayout>
  );
}
