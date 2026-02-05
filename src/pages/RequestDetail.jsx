import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { PageShell, Card, Badge, Button, Alert, Divider } from '../components/UI';
import { colors, spacing, text } from '../styles/theme';
import apiClient from '../lib/apiClient';

export function RequestDetail() {
  const { requestId } = useParams();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadRequest();
  }, [requestId]);

  const loadRequest = async () => {
    try {
      setLoading(true);
      const data = await apiClient.getRequest(requestId);
      setRequest(data);
    } catch (err) {
      setError('Failed to load request details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <PageShell title="Request Detail" subtitle={`Request: ${requestId}`}>
        <Card>
          <div style={{ ...text.body, textAlign: 'center', padding: spacing.xl, color: colors.muted }}>
            Loading request details...
          </div>
        </Card>
      </PageShell>
    );
  }

  if (error || !request) {
    return (
      <PageShell title="Request Detail" subtitle={`Request: ${requestId}`}>
        <Alert type="danger">
          {error || 'Request not found'}
        </Alert>
      </PageShell>
    );
  }

  const getStatusColor = (status) => {
    const colors_map = {
      'PENDING': colors.warning,
      'IN_REVIEW': colors.info,
      'APPROVED': colors.success,
      'REJECTED': colors.danger
    };
    return colors_map[status] || colors.muted;
  };

  return (
    <PageShell title="Request Detail" subtitle={`Request: ${requestId}`}>
      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: spacing.lg, marginBottom: spacing.xl }}>
        <Card title="Status" icon="📋">
          <div style={{ display: 'flex', alignItems: 'center', gap: spacing.md }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: getStatusColor(request.status) }}></div>
            <Badge text={request.status} tone={request.status === 'APPROVED' ? 'success' : request.status === 'REJECTED' ? 'danger' : 'warning'} />
          </div>
        </Card>

        <Card title="Priority" icon="⚡">
          <Badge text={request.priority} tone={request.priority === 'HIGH' ? 'danger' : request.priority === 'MEDIUM' ? 'warning' : 'success'} size="lg" />
        </Card>

        <Card title="Model" icon="🤖">
          <div style={{ ...text.body, fontWeight: 600 }}>{request.modelName || 'N/A'}</div>
          <div style={{ ...text.bodySmall, color: colors.muted, marginTop: spacing.sm }}>
            Model name
          </div>
        </Card>

        <Card title="Submitted" icon="📅">
          <div style={{ ...text.body, fontWeight: 600 }}>
            {new Date(request.submittedAt).toLocaleDateString()}
          </div>
          <div style={{ ...text.bodySmall, color: colors.muted, marginTop: spacing.sm }}>
            {new Date(request.submittedAt).toLocaleTimeString()}
          </div>
        </Card>
      </div>

      {/* Details */}
      <Card title="Request Details" highlight>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: spacing.lg }}>
          <div>
            <div style={{ ...text.label, marginBottom: spacing.sm }}>Description</div>
            <div style={{ ...text.body, color: colors.muted, lineHeight: 1.8 }}>
              {request.description || 'No description provided'}
            </div>
          </div>

          <div>
            <div style={{ ...text.label, marginBottom: spacing.sm }}>Required Fixes</div>
            {request.requiredFixes && request.requiredFixes.length > 0 ? (
              <ul style={{ ...text.body, paddingLeft: spacing.lg }}>
                {request.requiredFixes.map((fix, idx) => (
                  <li key={idx} style={{ marginBottom: spacing.sm }}>
                    {fix.description}
                  </li>
                ))}
              </ul>
            ) : (
              <div style={{ ...text.body, color: colors.muted }}>No fixes required</div>
            )}
          </div>
        </div>
      </Card>

      {/* Audit Timeline */}
      <Card title="Audit Timeline" icon="📝" style={{ marginTop: spacing.xl }}>
        {request.auditLog && request.auditLog.length > 0 ? (
          <div>
            {request.auditLog.map((entry, idx) => (
              <div key={idx} style={{ marginBottom: spacing.lg, paddingBottom: spacing.lg, borderBottom: idx < request.auditLog.length - 1 ? `1px solid ${colors.border}` : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: spacing.md, marginBottom: spacing.sm }}>
                  <div style={{ ...text.label, color: colors.orange }}>
                    {entry.action}
                  </div>
                  <Badge text={entry.actor || 'System'} tone="neutral" size="sm" />
                </div>
                <div style={{ ...text.bodySmall, color: colors.muted }}>
                  {new Date(entry.timestamp).toLocaleString()}
                </div>
                {entry.notes && (
                  <div style={{ ...text.body, marginTop: spacing.sm, color: colors.textDark }}>
                    {entry.notes}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div style={{ ...text.body, color: colors.muted }}>No audit history available</div>
        )}
      </Card>

      {/* Actions */}
      <div style={{ marginTop: spacing.xl, display: 'flex', gap: spacing.md, flexWrap: 'wrap' }}>
        <Button
          label="Make Decision"
          onClick={() => window.location.href = `/swat/requests/${requestId}/decide`}
          variant="primary"
        />
        <Button
          label="Back to Queue"
          onClick={() => window.location.href = '/swat/queue'}
          variant="secondary"
        />
      </div>
    </PageShell>
  );
}
