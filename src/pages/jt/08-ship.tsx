import { JobTrackerLayout } from '../../components/JobTrackerLayout';

export default function JTShip() {
  return (
    <JobTrackerLayout stepNumber={8} stepTitle="Ship" contextHeader="Step 8: Ship to Production">
      <h1>08 — Ship</h1>
      <p>Deploy Job Notification Tracker to production.</p>
    </JobTrackerLayout>
  );
}
