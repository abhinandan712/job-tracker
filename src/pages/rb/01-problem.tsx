import { PremiumLayout } from '../../components/PremiumLayout';

export default function Problem() {
  return (
    <PremiumLayout
      stepNumber={1}
      stepTitle="Problem"
      contextHeader="Step 1: Define the Problem"
      buildPanelContent="// AI Resume Builder - Problem Definition\n// TODO: Add Lovable prompt here"
    >
      <h1>01 — Problem</h1>
      <p>Define the core problem that AI Resume Builder solves.</p>
      <div style={{ marginTop: '24px', padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
        <h3>Instructions:</h3>
        <ul>
          <li>Identify the target user</li>
          <li>Define the pain points</li>
          <li>Articulate the solution</li>
        </ul>
      </div>
    </PremiumLayout>
  );
}
