import { PremiumLayout } from '../../components/PremiumLayout';

export default function Market() {
  return (
    <PremiumLayout
      stepNumber={2}
      stepTitle="Market"
      contextHeader="Step 2: Market Research"
      buildPanelContent="// AI Resume Builder - Market Analysis\n// TODO: Add Lovable prompt here"
    >
      <h1>02 — Market</h1>
      <p>Analyze the market opportunity and competitive landscape.</p>
      <div style={{ marginTop: '24px', padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
        <h3>Instructions:</h3>
        <ul>
          <li>Research competitors</li>
          <li>Identify market gaps</li>
          <li>Define unique value proposition</li>
        </ul>
      </div>
    </PremiumLayout>
  );
}
