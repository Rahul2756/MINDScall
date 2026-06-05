import React, { useState } from 'react';
import {
  Box, Card, CardContent, Typography, Tabs, Tab, Chip, Button, Grid,
  Snackbar, Alert, TextField, InputAdornment, Dialog, DialogTitle,
  DialogContent, DialogActions, Avatar,
} from '@mui/material';
import {
  Search as SearchIcon,
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Visibility as ViewIcon,
} from '@mui/icons-material';
import DataTable, { StatusChip, UserCell } from '../components/DataTable';
import { approvals } from '../data/mockData';

const priorityColors = {
  High: { bg: '#FFEBEE', color: '#C62828', border: '#FFCDD2' },
  Medium: { bg: '#FFF3E0', color: '#E65100', border: '#FFE0B2' },
  Low: { bg: '#E3F2FD', color: '#0D47A1', border: '#BBDEFB' },
};

const TabPanel = ({ children, value, index }) => (
  <div hidden={value !== index}>
    {value === index && <Box sx={{ pt: 2 }}>{children}</Box>}
  </div>
);

const Approval = () => {
  const [tab, setTab] = useState(0);
  const [search, setSearch] = useState('');
  const [snack, setSnack] = useState({ open: false, msg: '', type: 'success' });
  const [dialog, setDialog] = useState({ open: false, row: null, action: null });
  const [localApprovals, setLocalApprovals] = useState(approvals);

  const pending = localApprovals.filter((a) => a.status === 'Pending');
  const approved = localApprovals.filter((a) => a.status === 'Approved');
  const rejected = localApprovals.filter((a) => a.status === 'Rejected');

  const filterRows = (rows) =>
    rows.filter(
      (r) =>
        r.title.toLowerCase().includes(search.toLowerCase()) ||
        r.requester.toLowerCase().includes(search.toLowerCase()) ||
        r.dept.toLowerCase().includes(search.toLowerCase())
    );

  const handleAction = (action, row) => setDialog({ open: true, row, action });

  const confirmAction = () => {
    const { row, action } = dialog;
    setLocalApprovals((prev) =>
      prev.map((a) =>
        a.id === row.id
          ? { ...a, status: action === 'approve' ? 'Approved' : 'Rejected' }
          : a
      )
    );
    setSnack({
      open: true,
      msg: `Request "${row.title}" has been ${action === 'approve' ? 'approved' : 'rejected'}.`,
      type: action === 'approve' ? 'success' : 'error',
    });
    setDialog({ open: false, row: null, action: null });
  };

  const summaryCards = [
    { label: 'Pending', count: pending.length, color: '#F57C00', bg: '#FFF3E0' },
    { label: 'Approved', count: approved.length, color: '#2E7D32', bg: '#E8F5E9' },
    { label: 'Rejected', count: rejected.length, color: '#C62828', bg: '#FFEBEE' },
    { label: 'Total Value', count: '₹ 2.2Cr', color: '#0277BD', bg: '#E1F5FE' },
  ];

  const pendingColumns = [
    {
      field: 'title',
      headerName: 'Request Title',
      renderCell: (row) => (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 600, color: '#212121' }}>{row.title}</Typography>
          <Typography variant="caption" sx={{ color: '#9E9E9E' }}>{row.type}</Typography>
        </Box>
      ),
    },
    {
      field: 'requester',
      headerName: 'Requester',
      renderCell: (row) => (
        <UserCell
          avatar={row.requester.split(' ').map((n) => n[0]).join('')}
          name={row.requester}
          subtitle={row.dept}
        />
      ),
    },
    { field: 'submitted', headerName: 'Submitted' },
    {
      field: 'amount',
      headerName: 'Amount',
      renderCell: (row) => (
        <Typography variant="body2" sx={{ fontWeight: 700, color: '#212121' }}>{row.amount}</Typography>
      ),
    },
    {
      field: 'priority',
      headerName: 'Priority',
      renderCell: (row) => {
        const c = priorityColors[row.priority];
        return (
          <Chip
            label={row.priority}
            size="small"
            sx={{ bgcolor: c.bg, color: c.color, border: `1px solid ${c.border}`, fontWeight: 600, fontSize: '0.72rem', height: 24 }}
          />
        );
      },
    },
    {
      field: 'actions',
      headerName: 'Actions',
      renderCell: (row) => (
        <Box sx={{ display: 'flex', gap: 0.8 }}>
          <Button
            size="small"
            variant="contained"
            startIcon={<ApproveIcon />}
            onClick={() => handleAction('approve', row)}
            sx={{ fontSize: '0.7rem', py: 0.4, px: 1.2, bgcolor: '#2E7D32', '&:hover': { bgcolor: '#1B5E20' } }}
          >
            Approve
          </Button>
          <Button
            size="small"
            variant="outlined"
            startIcon={<RejectIcon />}
            onClick={() => handleAction('reject', row)}
            sx={{ fontSize: '0.7rem', py: 0.4, px: 1.2, borderColor: '#EF5350', color: '#C62828', '&:hover': { bgcolor: '#FFEBEE' } }}
          >
            Reject
          </Button>
        </Box>
      ),
    },
  ];

  const approvedColumns = [
    {
      field: 'title',
      headerName: 'Request Title',
      renderCell: (row) => (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>{row.title}</Typography>
          <Typography variant="caption" sx={{ color: '#9E9E9E' }}>{row.type}</Typography>
        </Box>
      ),
    },
    {
      field: 'requester',
      headerName: 'Requester',
      renderCell: (row) => <UserCell avatar={row.requester.split(' ').map((n) => n[0]).join('')} name={row.requester} subtitle={row.dept} />,
    },
    { field: 'amount', headerName: 'Amount', renderCell: (row) => <Typography variant="body2" sx={{ fontWeight: 700 }}>{row.amount}</Typography> },
    { field: 'approver', headerName: 'Approved By' },
    { field: 'approvedDate', headerName: 'Approved On' },
    { field: 'status', headerName: 'Status', renderCell: (row) => <StatusChip status={row.status} /> },
  ];

  const rejectedColumns = [
    {
      field: 'title',
      headerName: 'Request Title',
      renderCell: (row) => (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>{row.title}</Typography>
          <Typography variant="caption" sx={{ color: '#9E9E9E' }}>{row.type}</Typography>
        </Box>
      ),
    },
    {
      field: 'requester',
      headerName: 'Requester',
      renderCell: (row) => <UserCell avatar={row.requester.split(' ').map((n) => n[0]).join('')} name={row.requester} subtitle={row.dept} />,
    },
    { field: 'amount', headerName: 'Amount', renderCell: (row) => <Typography variant="body2" sx={{ fontWeight: 700 }}>{row.amount}</Typography> },
    { field: 'reason', headerName: 'Rejection Reason', renderCell: (row) => <Typography variant="caption" sx={{ color: '#C62828' }}>{row.reason}</Typography> },
    { field: 'rejectedDate', headerName: 'Rejected On' },
    { field: 'status', headerName: 'Status', renderCell: (row) => <StatusChip status={row.status} /> },
  ];

  return (
    <Box>
      {/* Summary Cards */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {summaryCards.map((s) => (
          <Grid item xs={6} sm={3} key={s.label}>
            <Card sx={{ borderRadius: 3, textAlign: 'center', py: 0.5 }}>
              <CardContent sx={{ py: 2, '&:last-child': { pb: 2 } }}>
                <Typography variant="h4" sx={{ fontWeight: 800, color: s.color }}>{s.count}</Typography>
                <Typography variant="body2" sx={{ color: '#78909C', fontWeight: 600, mt: 0.5 }}>{s.label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Main Card */}
      <Card sx={{ borderRadius: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5, flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Approval Management</Typography>
              <Typography variant="caption" sx={{ color: '#9E9E9E' }}>Review and action on pending requests</Typography>
            </Box>
            <TextField
              size="small"
              placeholder="Search approvals..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: '#9E9E9E', fontSize: 18 }} />
                  </InputAdornment>
                ),
              }}
              sx={{ width: 260 }}
            />
          </Box>

          <Tabs
            value={tab}
            onChange={(e, v) => setTab(v)}
            sx={{
              borderBottom: '1px solid #E0E0E0',
              '& .MuiTabs-indicator': { backgroundColor: '#2E7D32', height: 3, borderRadius: '3px 3px 0 0' },
            }}
          >
            <Tab label={<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>Pending <Chip label={pending.length} size="small" sx={{ bgcolor: '#FFF3E0', color: '#F57C00', fontWeight: 700, height: 20, fontSize: '0.7rem' }} /></Box>} />
            <Tab label={<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>Approved <Chip label={approved.length} size="small" sx={{ bgcolor: '#E8F5E9', color: '#2E7D32', fontWeight: 700, height: 20, fontSize: '0.7rem' }} /></Box>} />
            <Tab label={<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>Rejected <Chip label={rejected.length} size="small" sx={{ bgcolor: '#FFEBEE', color: '#C62828', fontWeight: 700, height: 20, fontSize: '0.7rem' }} /></Box>} />
          </Tabs>

          <TabPanel value={tab} index={0}>
            <DataTable columns={pendingColumns} rows={filterRows(pending)} />
          </TabPanel>
          <TabPanel value={tab} index={1}>
            <DataTable columns={approvedColumns} rows={filterRows(approved)} />
          </TabPanel>
          <TabPanel value={tab} index={2}>
            <DataTable columns={rejectedColumns} rows={filterRows(rejected)} />
          </TabPanel>
        </CardContent>
      </Card>

      {/* Confirm Dialog */}
      <Dialog
        open={dialog.open}
        onClose={() => setDialog({ open: false, row: null, action: null })}
        PaperProps={{ sx: { borderRadius: 3, minWidth: 360 } }}
      >
        <DialogTitle sx={{ fontWeight: 700, pb: 1 }}>
          {dialog.action === 'approve' ? '✅ Confirm Approval' : '❌ Confirm Rejection'}
        </DialogTitle>
        <DialogContent>
          {dialog.row && (
            <Box>
              <Typography variant="body2" sx={{ color: '#546E7A', mb: 2 }}>
                {dialog.action === 'approve'
                  ? 'Are you sure you want to approve this request?'
                  : 'Are you sure you want to reject this request?'}
              </Typography>
              <Box sx={{ bgcolor: '#F9FAFB', borderRadius: 2, p: 2, border: '1px solid #E0E0E0' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{dialog.row.title}</Typography>
                <Typography variant="caption" sx={{ color: '#78909C' }}>
                  {dialog.row.requester} · {dialog.row.dept} · {dialog.row.amount}
                </Typography>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button onClick={() => setDialog({ open: false, row: null, action: null })} sx={{ color: '#546E7A' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={confirmAction}
            sx={{
              bgcolor: dialog.action === 'approve' ? '#2E7D32' : '#C62828',
              '&:hover': { bgcolor: dialog.action === 'approve' ? '#1B5E20' : '#B71C1C' },
            }}
          >
            {dialog.action === 'approve' ? 'Yes, Approve' : 'Yes, Reject'}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={snack.open} autoHideDuration={4000} onClose={() => setSnack((s) => ({ ...s, open: false }))} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity={snack.type} variant="filled" onClose={() => setSnack((s) => ({ ...s, open: false }))} sx={{ borderRadius: 2 }}>
          {snack.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Approval;
