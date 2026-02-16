import { PremiumLayout } from '../../components/PremiumLayout';

export default function LLD() {
  return (
    <PremiumLayout
      stepNumber={5}
      stepTitle="LLD"
      contextHeader="Step 5: Low-Level Design"
      buildPanelContent="// AI Resume Builder - Low-Level Design\n// TODO: Add Lovable prompt here"
    >
      <h1>05 — LLD</h1>
      <p>Detail the low-level design and implementation plan.</p>
      <div style={{ marginTop: '24px', padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
        <h3>Instructions:</h3>
        <ul>
          <li>Define component details</li>
          <li>Plan state management</li>
          <li>Design UI components</li>
        </ul>
      </div>
    </PremiumLayout>
  );
}
