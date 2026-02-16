import { JobTrackerLayout } from '../../components/JobTrackerLayout';

export default function JTProblem() {
  return (
    <JobTrackerLayout stepNumber={1} stepTitle="Problem" contextHeader="Step 1: Define the Problem">
      <h1>01 — Problem</h1>
      <p>Define the core problem that Job Notification Tracker solves.</p>
      <div style={{ marginTop: '24px', padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
        <h3>Problem Statement:</h3>
        <p>Job seekers miss opportunities because they can't track all job postings efficiently across multiple platforms.</p>
      </div>
    </JobTrackerLayout>
  );
}
