import { PremiumLayout } from '../../components/PremiumLayout';

export default function Ship() {
  return (
    <PremiumLayout
      stepNumber={8}
      stepTitle="Ship"
      contextHeader="Step 8: Ship to Production"
      buildPanelContent="// AI Resume Builder - Deployment\n// TODO: Add Lovable prompt here"
    >
      <h1>08 — Ship</h1>
      <p>Deploy the application to production.</p>
      <div style={{ marginTop: '24px', padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
        <h3>Instructions:</h3>
        <ul>
          <li>Deploy to hosting platform</li>
          <li>Configure domain and SSL</li>
          <li>Set up monitoring</li>
        </ul>
      </div>
    </PremiumLayout>
  );
}
