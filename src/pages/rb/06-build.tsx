import { PremiumLayout } from '../../components/PremiumLayout';

export default function Build() {
  return (
    <PremiumLayout
      stepNumber={6}
      stepTitle="Build"
      contextHeader="Step 6: Build the Application"
      buildPanelContent="// AI Resume Builder - Build Implementation\n// TODO: Add Lovable prompt here"
    >
      <h1>06 — Build</h1>
      <p>Implement the core features of the application.</p>
      <div style={{ marginTop: '24px', padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
        <h3>Instructions:</h3>
        <ul>
          <li>Build core features</li>
          <li>Implement UI components</li>
          <li>Integrate AI functionality</li>
        </ul>
      </div>
    </PremiumLayout>
  );
}
