import React, { useEffect, useState } from 'react';
import { PageShell, Card, Table, Badge, Button, Toolbar, Checkbox, Select } from '../components/UI';
import { colors, spacing, text } from '../styles/theme';
import apiClient from '../lib/apiClient';

export function SwatQueue() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    search: ''
  });

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      setLoading(true);
      const data = await apiClient.getRequests();
      setRequests(Array.isArray(data) ? data : data.requests || []);
    } catch (error) {
      console.error('Failed to load requests:', error);
      setRequests([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredRequests = requests.filter(req => {
    if (filters.status && req.status !== filters.status) return false;
    if (filters.priority && req.priority !== filters.priority) return false;
    if (filters.search && !req.id.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });

  const getStatusBadge = (status) => {
    const tones = {
      'PENDING': 'warning',
      'IN_REVIEW': 'info',
      'APPROVED': 'success',
      'REJECTED': 'danger'
    };
    return <Badge text={status} tone={tones[status] || 'neutral'} />;
  };

  const getPriorityBadge = (priority) => {
    const tones = {
      'HIGH': 'danger',
      'MEDIUM': 'warning',
      'LOW': 'success'
    };
    return <Badge text={priority} tone={tones[priority] || 'neutral'} size="sm" />;
  };

  return (
    <PageShell title="SWAT Queue" subtitle="Review and manage security requests">
      {/* Filters */}
      <Toolbar>
        <div style={{ flex: 1, minWidth: 200 }}>
          <input
            type="text"
            placeholder="Search by request ID..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            style={{
              width: '100%',
              padding: `${spacing.sm}px ${spacing.md}px`,
              border: `1px solid ${colors.border}`,
              borderRadius: 6,
              fontSize: 14
            }}
          />
        </div>
        <Select
          options={[
            { label: 'All Status', value: '' },
            { label: 'Pending', value: 'PENDING' },
            { label: 'In Review', value: 'IN_REVIEW' },
            { label: 'Approved', value: 'APPROVED' },
            { label: 'Rejected', value: 'REJECTED' }
          ]}
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          placeholder="Filter by status"
        />
        <Select
          options={[
            { label: 'All Priority', value: '' },
            { label: 'High', value: 'HIGH' },
            { label: 'Medium', value: 'MEDIUM' },
            { label: 'Low', value: 'LOW' }
          ]}
          value={filters.priority}
          onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
          placeholder="Filter by priority"
        />
        <Button label="Clear Filters" onClick={() => setFilters({ status: '', priority: '', search: '' })} variant="outline" />
      </Toolbar>

      {/* Results */}
      <Card>
        {loading ? (
          <div style={{ ...text.body, textAlign: 'center', padding: spacing.xl, color: colors.muted }}>
            Loading requests...
          </div>
        ) : filteredRequests.length === 0 ? (
          <div style={{ ...text.body, textAlign: 'center', padding: spacing.xl, color: colors.muted }}>
            No requests found matching your filters.
          </div>
        ) : (
          <Table
            headers={['Request ID', 'Model', 'Status', 'Priority', 'Submitted', 'Action']}
            rows={filteredRequests.map(req => [
              <span style={{ fontWeight: 600 }}>{req.id}</span>,
              req.modelName || 'N/A',
              getStatusBadge(req.status),
              getPriorityBadge(req.priority),
              new Date(req.submittedAt).toLocaleDateString(),
              <Button
                label="Review"
                onClick={() => window.location.href = `/swat/requests/${req.id}`}
                variant="primary"
                size="sm"
              />
            ])}
          />
        )}
      </Card>

      {/* Summary Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: spacing.lg, marginTop: spacing.xl }}>
        <Card title="Total Requests" icon="📊">
          <div style={{ ...text.h2, color: colors.orange, marginBottom: spacing.sm }}>
            {requests.length}
          </div>
          <div style={{ ...text.bodySmall, color: colors.muted }}>
            Total security requests in queue
          </div>
        </Card>

        <Card title="Pending Review" icon="⏳">
          <div style={{ ...text.h2, color: colors.warning, marginBottom: spacing.sm }}>
            {requests.filter(r => r.status === 'PENDING').length}
          </div>
          <div style={{ ...text.bodySmall, color: colors.muted }}>
            Awaiting SWAT team review
          </div>
        </Card>

        <Card title="Approved" icon="✓">
          <div style={{ ...text.h2, color: colors.success, marginBottom: spacing.sm }}>
            {requests.filter(r => r.status === 'APPROVED').length}
          </div>
          <div style={{ ...text.bodySmall, color: colors.muted }}>
            Successfully approved
          </div>
        </Card>

        <Card title="High Priority" icon="🔴">
          <div style={{ ...text.h2, color: colors.danger, marginBottom: spacing.sm }}>
            {requests.filter(r => r.priority === 'HIGH').length}
          </div>
          <div style={{ ...text.bodySmall, color: colors.muted }}>
            Requires immediate attention
          </div>
        </Card>
      </div>
    </PageShell>
  );
}
