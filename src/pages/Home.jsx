import React, { useEffect, useState } from 'react';
import { PageShell, Card, Button, Badge, Alert } from '../components/UI';
import { colors, spacing, text } from '../styles/theme';
import apiClient from '../lib/apiClient';

export function Home() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSeedData = async () => {
    setLoading(true);
    try {
      await apiClient.seedRequests();
      setMessage({ type: 'success', text: 'Sample data seeded successfully!' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to seed data: ' + (error.message || 'Unknown error') });
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageShell title="SaferAI Governance Portal" subtitle="Manage security reviews and compliance workflows">
      {message && (
        <Alert type={message.type === 'success' ? 'success' : 'danger'} dismissible onDismiss={() => setMessage(null)}>
          {message.text}
        </Alert>
      )}

      {/* Hero Section */}
      <Card highlight>
        <div style={{ textAlign: 'center', padding: `${spacing.xl}px 0` }}>
          <div style={{ ...text.h2, marginBottom: spacing.md }}>Welcome to SaferAI Governance</div>
          <div style={{ ...text.body, color: colors.muted, marginBottom: spacing.lg, maxWidth: 600, margin: '0 auto' }}>
            Manage AI model security reviews, developer verifications, and SWAT team decisions in one unified portal.
          </div>
          <div style={{ display: 'flex', gap: spacing.md, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button label="View SWAT Queue" onClick={() => window.location.href = '/swat/queue'} variant="primary" />
            <Button label="Verify Submission" onClick={() => window.location.href = '/verify/REQ-1001'} variant="secondary" />
          </div>
        </div>
      </Card>

      {/* Portal Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: spacing.lg, marginTop: spacing.xl }}>
        <Card title="📋 SWAT Queue" icon="📋">
          <div style={{ ...text.body, marginBottom: spacing.md, color: colors.muted }}>
            Review and manage pending security requests from the SWAT team.
          </div>
          <Button label="Go to Queue" onClick={() => window.location.href = '/swat/queue'} variant="primary" />
        </Card>

        <Card title="✓ Developer Verification" icon="✓">
          <div style={{ ...text.body, marginBottom: spacing.md, color: colors.muted }}>
            Submit and verify AI model security improvements and fixes.
          </div>
          <Button label="Verify Now" onClick={() => window.location.href = '/verify/REQ-1001'} variant="primary" />
        </Card>

        <Card title="🔒 Security Reviews" icon="🔒">
          <div style={{ ...text.body, marginBottom: spacing.md, color: colors.muted }}>
            Track all security reviews and compliance status across models.
          </div>
          <Button label="View Reviews" onClick={() => window.location.href = '/swat/queue'} variant="primary" />
        </Card>
      </div>

      {/* Quick Tips */}
      <Card title="💡 Quick Tips" icon="💡" style={{ marginTop: spacing.xl }}>
        <ul style={{ ...text.body, lineHeight: 1.8, paddingLeft: spacing.lg }}>
          <li>Use the SWAT Queue to view all pending security requests</li>
          <li>Submit verification documents to prove security improvements</li>
          <li>Track the status of your submissions in real-time</li>
          <li>Contact the SWAT team for questions about specific requests</li>
        </ul>
      </Card>

      {/* System Status */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: spacing.lg, marginTop: spacing.xl }}>
        <Card title="System Status" icon="🟢">
          <div style={{ display: 'flex', alignItems: 'center', gap: spacing.md, marginBottom: spacing.md }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: colors.success }}></div>
            <span style={{ ...text.body }}>All systems operational</span>
          </div>
          <Badge text="Healthy" tone="success" />
        </Card>

        <Card title="API Status" icon="⚡">
          <div style={{ display: 'flex', alignItems: 'center', gap: spacing.md, marginBottom: spacing.md }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: colors.success }}></div>
            <span style={{ ...text.body }}>API responding normally</span>
          </div>
          <Badge text="Connected" tone="success" />
        </Card>

        <Card title="Database" icon="🗄️">
          <div style={{ display: 'flex', alignItems: 'center', gap: spacing.md, marginBottom: spacing.md }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: colors.success }}></div>
            <span style={{ ...text.body }}>Database synced</span>
          </div>
          <Badge text="Ready" tone="success" />
        </Card>
      </div>

      {/* Development Tools */}
      <Card title="🛠️ Development Tools" icon="🛠️" style={{ marginTop: spacing.xl }}>
        <div style={{ ...text.body, marginBottom: spacing.lg, color: colors.muted }}>
          Use these tools to test and develop the portal:
        </div>
        <Button 
          label={loading ? 'Seeding...' : 'Seed Sample Data'} 
          onClick={handleSeedData} 
          disabled={loading}
          variant="secondary"
        />
        <div style={{ ...text.bodySmall, marginTop: spacing.md, color: colors.muted }}>
          Creates sample requests for testing the portal functionality.
        </div>
      </Card>
    </PageShell>
  );
}
