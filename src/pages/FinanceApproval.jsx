import React, { useState } from 'react';
import {
  Box, Card, CardContent, Typography, Tabs, Tab, Chip, Button, Grid,
  Dialog, DialogTitle, DialogContent, DialogActions, Drawer, IconButton,
  TextField, Avatar, Divider, LinearProgress, Paper,
} from '@mui/material';
import {
  Close as CloseIcon,
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Replay as ReworkIcon,
  AccountBalance as FinanceIcon,
  TrendingUp as TrendIcon,
  HourglassEmpty as PendingIcon,
  AttachMoney as MoneyIcon,
  Visibility as ViewIcon,
  ReceiptLong as ReceiptIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';

// ── Mock Data ──────────────────────────────────────────────────────────────────
const MOCK_REQUESTS = [
  {
    id: 'FIN-2026-001', title: 'Automated Welding Line Upgrade', department: 'Engineering',
    requester: 'Arjun Mehta', amount: '₹ 18,50,000', budget: 'CAPEX Q2', category: 'Capital Expenditure',
    status: 'Pending', priority: 'High', submittedOn: '02 Jun 2026', slaDays: 2,
    approvedBy: null, hodApproval: 'Approved', l1Approval: 'Approved',
    description: 'Upgrading the robotic welding line to improve throughput by 35% and reduce rework.',
    history: [
      { user: 'Ravi Kumar', action: 'Submitted', date: '02 Jun 2026', note: 'Submitted for finance review.' },
      { user: 'Sunita Patel', action: 'L1 Approved', date: '03 Jun 2026', note: 'Budget within BU allocation.' },
      { user: 'Rajesh HOD', action: 'HOD Approved', date: '04 Jun 2026', note: 'Strategic priority confirmed.' },
    ],
  },
  {
    id: 'FIN-2026-002', title: 'ERP Module Expansion — HR & Payroll', department: 'IT',
    requester: 'Priya Nair', amount: '₹ 9,20,000', budget: 'OPEX Q2', category: 'Software License',
    status: 'Pending', priority: 'Medium', submittedOn: '03 Jun 2026', slaDays: 1,
    approvedBy: null, hodApproval: 'Approved', l1Approval: 'Approved',
    description: 'Extending ERP to cover HR module with payroll integration for all 3 plants.',
    history: [
      { user: 'Priya Nair', action: 'Submitted', date: '03 Jun 2026', note: 'New module licensing cost.' },
      { user: 'Amit Shah', action: 'L1 Approved', date: '04 Jun 2026', note: 'Within IT OPEX envelope.' },
    ],
  },
  {
    id: 'FIN-2026-003', title: 'R&D Lab Equipment Procurement', department: 'R&D',
    requester: 'Kavya Sharma', amount: '₹ 32,00,000', budget: 'CAPEX Q3', category: 'Capital Expenditure',
    status: 'Approved', priority: 'High', submittedOn: '28 May 2026', slaDays: 0,
    approvedBy: 'CFO — Vinod Tiwari', hodApproval: 'Approved', l1Approval: 'Approved',
    description: 'High-precision spectrometers and tensile testers for the new material innovation lab.',
    history: [
      { user: 'Kavya Sharma', action: 'Submitted', date: '28 May 2026', note: '' },
      { user: 'HOD R&D', action: 'HOD Approved', date: '29 May 2026', note: '' },
      { user: 'CFO Office', action: 'Finance Approved', date: '31 May 2026', note: 'Aligned with innovation budget.' },
    ],
  },
  {
    id: 'FIN-2026-004', title: 'Office Renovation — Plant 2', department: 'Admin',
    requester: 'Deepak Rao', amount: '₹ 5,80,000', budget: 'OPEX Q2', category: 'Infrastructure',
    status: 'Rejected', priority: 'Low', submittedOn: '25 May 2026', slaDays: 0,
    approvedBy: null, hodApproval: 'Approved', l1Approval: 'Approved',
    description: 'Office interior upgrade for Plant 2 administrative block.',
    history: [
      { user: 'Deepak Rao', action: 'Submitted', date: '25 May 2026', note: '' },
      { user: 'Finance Team', action: 'Rejected', date: '30 May 2026', note: 'Deferred to Q4 — budget freeze in effect.' },
    ],
  },
  {
    id: 'FIN-2026-005', title: 'Safety Training Program — External Agency', department: 'HR',
    requester: 'Sneha Joshi', amount: '₹ 2,40,000', budget: 'OPEX Q2', category: 'Training & Development',
    status: 'Pending', priority: 'Medium', submittedOn: '04 Jun 2026', slaDays: 3,
    approvedBy: null, hodApproval: 'Approved', l1Approval: 'Pending',
    description: 'Mandatory safety compliance training by certified external agency for all shop-floor staff.',
    history: [
      { user: 'Sneha Joshi', action: 'Submitted', date: '04 Jun 2026', note: 'Annual compliance requirement.' },
    ],
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
const PRIORITY_META = {
  High:   { color: '#C62828', bg: '#FFEBEE' },
  Medium: { color: '#E65100', bg: '#FFF3E0' },
  Low:    { color: '#2E7D32', bg: '#E8F5E9' },
};

const STATUS_META = {
  Pending:  { color: '#F57C00', bg: '#FFF3E0', label: 'Pending' },
  Approved: { color: '#2E7D32', bg: '#E8F5E9', label: 'Approved' },
  Rejected: { color: '#C62828', bg: '#FFEBEE', label: 'Rejected' },
};

const InfoRow = ({ label, value, bold }) => (
  <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 0.9, borderBottom: '1px solid #F1F5F9' }}>
    <Typography variant="caption" sx={{ color: '#78909C', fontWeight: 600 }}>{label}</Typography>
    <Typography variant="caption" sx={{ fontWeight: bold ? 800 : 600, color: '#1A2332', textAlign: 'right', maxWidth: '65%' }}>{value}</Typography>
  </Box>
);

// ── Main Page ─────────────────────────────────────────────────────────────────
const FinanceApproval = () => {
  const [tab, setTab] = useState(0);
  const [selected, setSelected] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dialog, setDialog] = useState({ open: false, action: null });
  const [dialogNote, setDialogNote] = useState('');
  const [requests, setRequests] = useState(MOCK_REQUESTS);

  const pending  = requests.filter(r => r.status === 'Pending');
  const approved = requests.filter(r => r.status === 'Approved');
  const rejected = requests.filter(r => r.status === 'Rejected');

  const totalValue = requests.reduce((sum, r) => {
    const n = parseFloat(r.amount.replace(/[₹,\s]/g, ''));
    return sum + (isNaN(n) ? 0 : n);
  }, 0);

  const openDetail = (row) => { setSelected(row); setDrawerOpen(true); };
  const openDialog = (action) => setDialog({ open: true, action });
  const closeDialog = () => { setDialog({ open: false, action: null }); setDialogNote(''); };

  const confirmAction = () => {
    const newStatus = dialog.action === 'approve' ? 'Approved' : 'Rejected';
    setRequests(prev => prev.map(r => r.id === selected.id ? { ...r, status: newStatus } : r));
    setSelected(prev => ({ ...prev, status: newStatus }));
    closeDialog();
    setDrawerOpen(false);
  };

  const tableRows = tab === 0 ? pending : tab === 1 ? approved : rejected;

  return (
    <Box>
      {/* ── KPI Cards ── */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {[
          { label: 'Pending Review',  value: pending.length,    color: '#F57C00', bg: '#FFF3E0',  icon: <PendingIcon /> },
          { label: 'Approved',        value: approved.length,   color: '#2E7D32', bg: '#E8F5E9',  icon: <ApproveIcon /> },
          { label: 'Rejected',        value: rejected.length,   color: '#C62828', bg: '#FFEBEE',  icon: <RejectIcon /> },
          { label: 'Total Value',     value: `₹ ${(totalValue/100000).toFixed(1)}L`, color: '#1565C0', bg: '#E3F2FD', icon: <MoneyIcon /> },
          { label: 'SLA Breached',    value: pending.filter(r => r.slaDays === 0).length, color: '#6A1B9A', bg: '#F3E5F5', icon: <WarningIcon /> },
          { label: 'Total Requests',  value: requests.length,   color: '#00838F', bg: '#E0F7FA',  icon: <ReceiptIcon /> },
        ].map(k => (
          <Grid item xs={6} sm={4} md={2} key={k.label}>
            <Card sx={{ borderRadius: 3, border: `1px solid ${k.color}20`, transition: 'all 0.2s', '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 8px 24px ${k.color}20` } }}>
              <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0.5 }}>
                  <Typography variant="h4" sx={{ fontWeight: 900, color: k.color, lineHeight: 1 }}>{k.value}</Typography>
                  <Box sx={{ bgcolor: k.bg, borderRadius: 1.5, p: 0.6, display: 'flex', color: k.color }}>{k.icon}</Box>
                </Box>
                <Typography variant="caption" sx={{ color: '#78909C', fontWeight: 600, display: 'block', mt: 0.5, fontSize: '0.72rem' }}>{k.label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* ── Queue Table ── */}
      <Card sx={{ borderRadius: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
            <FinanceIcon sx={{ color: '#1565C0' }} />
            <Typography variant="h6" sx={{ fontWeight: 800, flex: 1 }}>Finance Approval Queue</Typography>
            <Chip label="CFO Review" size="small" sx={{ bgcolor: '#E3F2FD', color: '#1565C0', fontWeight: 700 }} />
          </Box>

          <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ borderBottom: '1px solid #E0E0E0', mb: 1, '& .MuiTabs-indicator': { bgcolor: '#1565C0' }, '& .Mui-selected': { color: '#1565C0 !important' } }}>
            <Tab label={<Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>Pending <Chip label={pending.length} size="small" sx={{ bgcolor: '#FFF3E0', color: '#F57C00', height: 20, fontWeight: 700 }} /></Box>} />
            <Tab label={<Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>Approved <Chip label={approved.length} size="small" sx={{ bgcolor: '#E8F5E9', color: '#2E7D32', height: 20, fontWeight: 700 }} /></Box>} />
            <Tab label={<Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>Rejected <Chip label={rejected.length} size="small" sx={{ bgcolor: '#FFEBEE', color: '#C62828', height: 20, fontWeight: 700 }} /></Box>} />
          </Tabs>

          {/* Table Header */}
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr 0.8fr 0.9fr 0.7fr 0.6fr 0.8fr', gap: 1, px: 1.5, py: 1, bgcolor: '#F8FAFC', borderRadius: 1.5, mb: 0.5 }}>
            {['Request ID', 'Title', 'Requester', 'Amount', 'Category', 'Priority', 'Action'].map(h => (
              <Typography key={h} variant="caption" sx={{ fontWeight: 800, color: '#546E7A', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: 0.3 }}>{h}</Typography>
            ))}
          </Box>

          {/* Rows */}
          {tableRows.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 6, color: '#90A4AE' }}>
              <ReceiptIcon sx={{ fontSize: 48, mb: 1, opacity: 0.3 }} />
              <Typography variant="body2" sx={{ fontWeight: 600 }}>No records in this category</Typography>
            </Box>
          ) : tableRows.map((row, i) => {
            const sm = STATUS_META[row.status];
            const pm = PRIORITY_META[row.priority];
            return (
              <Box key={row.id} sx={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr 0.8fr 0.9fr 0.7fr 0.6fr 0.8fr', gap: 1, px: 1.5, py: 1.5, borderBottom: i < tableRows.length - 1 ? '1px solid #F1F5F9' : 'none', alignItems: 'center', '&:hover': { bgcolor: '#F8FAFC', borderRadius: 1.5 }, transition: 'all 0.15s' }}>
                <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 700, color: '#1565C0' }}>{row.id}</Typography>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: '#1A2332', lineHeight: 1.3 }} noWrap>{row.title}</Typography>
                  <Typography variant="caption" sx={{ color: '#90A4AE' }}>{row.department}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                  <Avatar sx={{ width: 24, height: 24, fontSize: '0.6rem', fontWeight: 800, bgcolor: '#1A2332' }}>{row.requester.split(' ').map(n => n[0]).join('')}</Avatar>
                  <Typography variant="caption" sx={{ fontWeight: 600 }} noWrap>{row.requester}</Typography>
                </Box>
                <Typography variant="body2" sx={{ fontWeight: 800, color: '#1A2332' }}>{row.amount}</Typography>
                <Typography variant="caption" sx={{ color: '#546E7A', fontWeight: 500 }} noWrap>{row.category}</Typography>
                <Chip label={row.priority} size="small" sx={{ bgcolor: pm.bg, color: pm.color, fontWeight: 700, fontSize: '0.68rem', height: 20 }} />
                <Button size="small" variant="outlined" startIcon={<ViewIcon sx={{ fontSize: '13px !important' }} />} onClick={() => openDetail(row)} sx={{ fontSize: '0.72rem', borderColor: '#1565C0', color: '#1565C0', '&:hover': { bgcolor: '#E3F2FD' } }}>
                  Review
                </Button>
              </Box>
            );
          })}
        </CardContent>
      </Card>

      {/* ── Detail Drawer ── */}
      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)} PaperProps={{ sx: { width: { xs: '100%', md: 560 }, bgcolor: '#F8FAFC' } }}>
        {selected && (
          <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            {/* Header */}
            <Box sx={{ p: 3, bgcolor: '#1A2332', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#fff', lineHeight: 1.3 }}>Finance Review</Typography>
                <Typography variant="caption" sx={{ color: '#90CAF9', fontFamily: 'monospace' }}>{selected.id}</Typography>
              </Box>
              <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: 'rgba(255,255,255,0.7)', mt: -0.5 }}><CloseIcon /></IconButton>
            </Box>

            <Box sx={{ flex: 1, overflowY: 'auto', p: 3 }}>

              {/* Status banner */}
              <Paper elevation={0} sx={{ p: 2, mb: 2.5, borderRadius: 2, bgcolor: STATUS_META[selected.status].bg, border: `1px solid ${STATUS_META[selected.status].color}30` }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: STATUS_META[selected.status].color, flexShrink: 0 }} />
                  <Typography variant="body2" sx={{ fontWeight: 800, color: STATUS_META[selected.status].color }}>
                    {selected.status === 'Approved' ? `Approved by ${selected.approvedBy}` : selected.status === 'Rejected' ? 'Rejected by Finance' : 'Awaiting Finance Approval'}
                  </Typography>
                </Box>
              </Paper>

              {/* Title */}
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#1A2332', mb: 0.5 }}>{selected.title}</Typography>
              <Typography variant="body2" sx={{ color: '#546E7A', mb: 2.5, lineHeight: 1.6 }}>{selected.description}</Typography>

              {/* Details */}
              <Card sx={{ borderRadius: 2, mb: 2.5, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                <CardContent sx={{ p: 2 }}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#1565C0', textTransform: 'uppercase', letterSpacing: 0.5, display: 'block', mb: 1 }}>Request Details</Typography>
                  <InfoRow label="Request ID"   value={selected.id} bold />
                  <InfoRow label="Department"   value={selected.department} />
                  <InfoRow label="Requester"    value={selected.requester} />
                  <InfoRow label="Amount"       value={selected.amount} bold />
                  <InfoRow label="Budget Head"  value={selected.budget} />
                  <InfoRow label="Category"     value={selected.category} />
                  <InfoRow label="Submitted On" value={selected.submittedOn} />
                  <InfoRow label="Priority"     value={selected.priority} />
                </CardContent>
              </Card>

              {/* Approval Chain */}
              <Card sx={{ borderRadius: 2, mb: 2.5, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                <CardContent sx={{ p: 2 }}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#6A1B9A', textTransform: 'uppercase', letterSpacing: 0.5, display: 'block', mb: 1.5 }}>Approval Chain</Typography>
                  {[
                    { stage: 'L1 Manager', status: selected.l1Approval },
                    { stage: 'HOD',        status: selected.hodApproval },
                    { stage: 'Finance',    status: selected.status === 'Approved' ? 'Approved' : selected.status === 'Rejected' ? 'Rejected' : 'Pending' },
                  ].map((stage, i) => {
                    const col = stage.status === 'Approved' ? '#2E7D32' : stage.status === 'Rejected' ? '#C62828' : '#F57C00';
                    const bg  = stage.status === 'Approved' ? '#E8F5E9' : stage.status === 'Rejected' ? '#FFEBEE' : '#FFF3E0';
                    return (
                      <Box key={i} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 0.9, borderBottom: i < 2 ? '1px solid #F1F5F9' : 'none' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Box sx={{ width: 24, height: 24, borderRadius: '50%', bgcolor: col + '20', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Typography variant="caption" sx={{ fontWeight: 800, color: col, fontSize: '0.65rem' }}>{i + 1}</Typography>
                          </Box>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>{stage.stage}</Typography>
                        </Box>
                        <Chip label={stage.status} size="small" sx={{ bgcolor: bg, color: col, fontWeight: 700, fontSize: '0.68rem', height: 20 }} />
                      </Box>
                    );
                  })}
                </CardContent>
              </Card>

              {/* Audit History */}
              <Card sx={{ borderRadius: 2, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                <CardContent sx={{ p: 2 }}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#00838F', textTransform: 'uppercase', letterSpacing: 0.5, display: 'block', mb: 1.5 }}>Audit Trail</Typography>
                  {selected.history.map((h, i) => (
                    <Box key={i} sx={{ display: 'flex', gap: 1.5, mb: i < selected.history.length - 1 ? 1.5 : 0 }}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <Avatar sx={{ width: 28, height: 28, fontSize: '0.65rem', fontWeight: 800, bgcolor: '#1A2332' }}>{h.user.split(' ').map(n => n[0]).join('')}</Avatar>
                        {i < selected.history.length - 1 && <Box sx={{ width: 2, flex: 1, bgcolor: '#E0E0E0', my: 0.5, minHeight: 16 }} />}
                      </Box>
                      <Box sx={{ flex: 1, pb: 0.5 }}>
                        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
                          <Typography variant="caption" sx={{ fontWeight: 700 }}>{h.user}</Typography>
                          <Chip label={h.action} size="small" sx={{ height: 18, fontSize: '0.65rem', fontWeight: 700, bgcolor: '#F1F5F9', color: '#475569' }} />
                          <Typography variant="caption" sx={{ color: '#90A4AE', ml: 'auto' }}>{h.date}</Typography>
                        </Box>
                        {h.note && <Typography variant="caption" sx={{ color: '#64748B', display: 'block', mt: 0.25 }}>{h.note}</Typography>}
                      </Box>
                    </Box>
                  ))}
                </CardContent>
              </Card>
            </Box>

            {/* Action Footer */}
            {selected.status === 'Pending' && (
              <Box sx={{ p: 3, borderTop: '1px solid #E0E0E0', bgcolor: '#fff', display: 'flex', gap: 1.5 }}>
                <Button fullWidth variant="contained" color="success" startIcon={<ApproveIcon />} onClick={() => openDialog('approve')} sx={{ fontWeight: 700 }}>Approve</Button>
                <Button fullWidth variant="contained" color="error" startIcon={<RejectIcon />} onClick={() => openDialog('reject')} sx={{ fontWeight: 700 }}>Reject</Button>
                <Button fullWidth variant="outlined" color="warning" startIcon={<ReworkIcon />} onClick={() => openDialog('rework')} sx={{ fontWeight: 700, borderWidth: 2 }}>Rework</Button>
              </Box>
            )}
          </Box>
        )}
      </Drawer>

      {/* ── Confirm Dialog ── */}
      <Dialog open={dialog.open} onClose={closeDialog} PaperProps={{ sx: { borderRadius: 3, minWidth: 400 } }}>
        <DialogTitle sx={{ fontWeight: 800, color: dialog.action === 'approve' ? '#2E7D32' : dialog.action === 'reject' ? '#C62828' : '#E65100' }}>
          {dialog.action === 'approve' ? '✅ Confirm Finance Approval' : dialog.action === 'reject' ? '❌ Reject Request' : '🔄 Send for Rework'}
        </DialogTitle>
        <DialogContent>
          {dialog.action === 'approve' ? (
            <Typography variant="body2">You are granting <strong>Finance Approval</strong> for this request. This action will be logged in the audit trail.</Typography>
          ) : (
            <Box>
              <Typography variant="body2" sx={{ mb: 2 }}>
                {dialog.action === 'reject' ? 'Provide a reason for rejection. This will be communicated to the requester.' : 'Specify what needs to be corrected before resubmission.'}
              </Typography>
              <TextField
                fullWidth multiline rows={3}
                label={dialog.action === 'reject' ? 'Rejection Reason *' : 'Rework Comments *'}
                value={dialogNote}
                onChange={e => setDialogNote(e.target.value)}
                placeholder={dialog.action === 'reject' ? 'e.g. Budget freeze in Q2 — defer to Q4.' : 'e.g. Attach 3 vendor quotes before resubmission.'}
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2, gap: 1 }}>
          <Button onClick={closeDialog} variant="outlined">Cancel</Button>
          <Button
            variant="contained"
            disabled={(dialog.action === 'reject' || dialog.action === 'rework') && !dialogNote.trim()}
            onClick={confirmAction}
            color={dialog.action === 'approve' ? 'success' : dialog.action === 'reject' ? 'error' : 'warning'}
            sx={{ fontWeight: 700 }}
          >
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default FinanceApproval;
