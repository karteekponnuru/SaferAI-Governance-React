import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { PageShell, Card, Button, FormGroup, Input, Textarea, Alert, Badge } from '../components/UI';
import { colors, spacing, text } from '../styles/theme';
import apiClient from '../lib/apiClient';

export function Verification() {
  const { requestId } = useParams();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [promptText, setPromptText] = useState('');
  const [codeZipUri, setCodeZipUri] = useState('');
  const [message, setMessage] = useState(null);
  const [verification, setVerification] = useState(null);

  useEffect(() => {
    loadRequest();
  }, [requestId]);

  const loadRequest = async () => {
    try {
      setLoading(true);
      const data = await apiClient.getRequest(requestId);
      setRequest(data);
    } catch (error) {
      console.error('Failed to load request:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!promptText.trim()) {
      setMessage({ type: 'error', text: 'Please enter the updated prompt text' });
      return;
    }

    try {
      setSubmitting(true);
      const response = await apiClient.submitVerification(requestId, {
        promptText,
        codeZipUri
      });
      setMessage({ type: 'success', text: 'Submission received! Verification in progress...' });
      setPromptText('');
      setCodeZipUri('');
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to submit: ' + (error.message || 'Unknown error') });
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerify = async () => {
    try {
      setSubmitting(true);
      const response = await apiClient.verifySubmission(requestId, {});
      setVerification(response);
      setMessage({ type: 'success', text: 'Verification completed!' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Verification failed: ' + (error.message || 'Unknown error') });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <PageShell title="Developer Verification" subtitle={`Request: ${requestId}`}>
        <Card>
          <div style={{ ...text.body, textAlign: 'center', padding: spacing.xl, color: colors.muted }}>
            Loading request details...
          </div>
        </Card>
      </PageShell>
    );
  }

  if (!request) {
    return (
      <PageShell title="Developer Verification" subtitle={`Request: ${requestId}`}>
        <Alert type="danger">Request not found</Alert>
      </PageShell>
    );
  }

  return (
    <PageShell title="Developer Verification" subtitle={`Request: ${requestId}`}>
      {message && (
        <Alert type={message.type === 'success' ? 'success' : 'danger'} dismissible onDismiss={() => setMessage(null)}>
          {message.text}
        </Alert>
      )}

      {/* Request Summary */}
      <Card title="Request Summary" highlight>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: spacing.lg }}>
          <div>
            <div style={{ ...text.label, marginBottom: spacing.sm }}>Model Name</div>
            <div style={{ ...text.body, fontWeight: 600 }}>{request.modelName || 'N/A'}</div>
          </div>
          <div>
            <div style={{ ...text.label, marginBottom: spacing.sm }}>Status</div>
            <Badge text={request.status} tone={request.status === 'APPROVED' ? 'success' : 'warning'} />
          </div>
          <div>
            <div style={{ ...text.label, marginBottom: spacing.sm }}>Priority</div>
            <Badge text={request.priority} tone={request.priority === 'HIGH' ? 'danger' : 'warning'} />
          </div>
        </div>

        {request.requiredFixes && request.requiredFixes.length > 0 && (
          <div style={{ marginTop: spacing.lg }}>
            <div style={{ ...text.h4, marginBottom: spacing.md }}>Required Fixes</div>
            <ul style={{ ...text.body, paddingLeft: spacing.lg }}>
              {request.requiredFixes.map((fix, idx) => (
                <li key={idx} style={{ marginBottom: spacing.sm }}>
                  <span style={{ fontWeight: 600 }}>{fix.id}:</span> {fix.description}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Card>

      {/* Submission Form */}
      <Card title="Submit Verification" style={{ marginTop: spacing.xl }}>
        <FormGroup label="Updated Prompt Text" required>
          <Textarea
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
            placeholder="Paste your updated prompt text here. Include all required fixes."
            minHeight={140}
          />
        </FormGroup>

        <FormGroup label="Code Zip S3 URI (Optional)">
          <Input
            type="text"
            placeholder="s3://bucket/path/to/code.zip"
            value={codeZipUri}
            onChange={(e) => setCodeZipUri(e.target.value)}
          />
        </FormGroup>

        <div style={{ display: 'flex', gap: spacing.md, flexWrap: 'wrap' }}>
          <Button
            label="Submit Changes"
            onClick={handleSubmit}
            disabled={submitting || !promptText.trim()}
            variant="primary"
          />
          <Button
            label="Run Verification"
            onClick={handleVerify}
            disabled={submitting}
            variant="secondary"
          />
        </div>
      </Card>

      {/* Verification Results */}
      {verification && (
        <Card title="✓ Verification Results" highlight={verification.verdict === 'PASS'} style={{ marginTop: spacing.xl }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: spacing.md, marginBottom: spacing.lg }}>
            <div style={{
              padding: `${spacing.sm}px ${spacing.md}px`,
              borderRadius: 12,
              background: verification.verdict === 'PASS' ? colors.successLight : colors.dangerLight,
              color: verification.verdict === 'PASS' ? colors.success : colors.danger,
              fontWeight: 700,
              fontSize: 14
            }}>
              {verification.verdict === 'PASS' ? '✓ PASSED' : '✕ FAILED'}
            </div>
          </div>

          <div style={{ ...text.body, marginBottom: spacing.md, lineHeight: 1.6 }}>
            {verification.notes}
          </div>

          {verification.verdict === 'PASS' && (
            <Alert type="success" dismissible={false}>
              Your submission passed verification and has been sent to the SWAT team for final review.
            </Alert>
          )}

          {verification.missingFixIds && verification.missingFixIds.length > 0 && (
            <div style={{ marginTop: spacing.lg }}>
              <div style={{ ...text.h4, marginBottom: spacing.md, color: colors.danger }}>
                Missing Fixes
              </div>
              <ul style={{ ...text.body, paddingLeft: spacing.lg }}>
                {verification.missingFixIds.map((fixId, idx) => (
                  <li key={idx} style={{ marginBottom: spacing.sm }}>
                    {fixId}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>
      )}

      {/* Actions */}
      <div style={{ marginTop: spacing.xl, display: 'flex', gap: spacing.md, flexWrap: 'wrap' }}>
        <Button
          label="Back to Home"
          onClick={() => window.location.href = '/'}
          variant="secondary"
        />
      </div>
    </PageShell>
  );
}
