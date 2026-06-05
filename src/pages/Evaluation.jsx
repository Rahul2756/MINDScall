import React, { useState } from 'react';
import {
  Box, Card, CardContent, Typography, Tabs, Tab, Chip, Avatar,
  Grid, Button, Snackbar, Alert, TextField, InputAdornment, IconButton,
} from '@mui/material';
import {
  Search as SearchIcon,
  Star as StarIcon,
  Visibility as ViewIcon,
} from '@mui/icons-material';
import DataTable, { StatusChip, UserCell } from '../components/DataTable';
import { evaluations } from '../data/mockData';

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

const Evaluation = () => {
  const [tab, setTab] = useState(0);
  const [search, setSearch] = useState('');
  const [snack, setSnack] = useState({ open: false, msg: '' });

  const pending = evaluations.filter((e) => e.status === 'Pending');
  const approved = evaluations.filter((e) => e.status === 'Approved');
  const rejected = evaluations.filter((e) => e.status === 'Rejected');

  const filterRows = (rows) =>
    rows.filter((r) =>
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.submitter.toLowerCase().includes(search.toLowerCase()) ||
      r.dept.toLowerCase().includes(search.toLowerCase())
    );

  const summaryCards = [
    { label: 'Pending', count: pending.length, color: '#F57C00', bg: '#FFF3E0' },
    { label: 'Approved', count: approved.length, color: '#2E7D32', bg: '#E8F5E9' },
    { label: 'Rejected', count: rejected.length, color: '#C62828', bg: '#FFEBEE' },
    { label: 'Total', count: evaluations.length, color: '#0277BD', bg: '#E1F5FE' },
  ];

  const baseColumns = [
    {
      field: 'title',
      headerName: 'Idea / Proposal',
      renderCell: (row) => (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 600, color: '#212121' }}>{row.title}</Typography>
          <Typography variant="caption" sx={{ color: '#9E9E9E' }}>{row.dept}</Typography>
        </Box>
      ),
    },
    {
      field: 'submitter',
      headerName: 'Submitted By',
      renderCell: (row) => <UserCell avatar={row.submitter.split(' ').map((n) => n[0]).join('')} name={row.submitter} />,
    },
    { field: 'submitted', headerName: 'Date Submitted' },
    { field: 'evaluator', headerName: 'Evaluator' },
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
      field: 'status',
      headerName: 'Status',
      renderCell: (row) => <StatusChip status={row.status} />,
    },
  ];

  const approvedColumns = [
    ...baseColumns,
    {
      field: 'score',
      headerName: 'Score',
      renderCell: (row) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <StarIcon sx={{ color: '#FFC107', fontSize: 16 }} />
          <Typography variant="body2" sx={{ fontWeight: 700, color: '#2E7D32' }}>{row.score}/100</Typography>
        </Box>
      ),
    },
  ];

  const pendingColumns = [
    ...baseColumns,
    {
      field: 'action',
      headerName: 'Action',
      renderCell: (row) => (
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            size="small"
            variant="contained"
            onClick={() => setSnack({ open: true, msg: `Evaluation started for: ${row.title}` })}
            sx={{ fontSize: '0.72rem', py: 0.5, px: 1.5 }}
          >
            Evaluate
          </Button>
          <IconButton size="small">
            <ViewIcon fontSize="small" sx={{ color: '#546E7A' }} />
          </IconButton>
        </Box>
      ),
    },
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

      {/* Main Table Card */}
      <Card sx={{ borderRadius: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5, flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Evaluation Records</Typography>
              <Typography variant="caption" sx={{ color: '#9E9E9E' }}>Track all innovation proposals in the evaluation pipeline</Typography>
            </Box>
            <TextField
              size="small"
              placeholder="Search evaluations..."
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
              mb: 0,
              '& .MuiTab-root': { minWidth: 120 },
              '& .MuiTabs-indicator': { backgroundColor: '#2E7D32', height: 3, borderRadius: '3px 3px 0 0' },
            }}
          >
            <Tab
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  Pending
                  <Chip label={pending.length} size="small" sx={{ bgcolor: '#FFF3E0', color: '#F57C00', fontWeight: 700, height: 20, fontSize: '0.7rem' }} />
                </Box>
              }
            />
            <Tab
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  Approved
                  <Chip label={approved.length} size="small" sx={{ bgcolor: '#E8F5E9', color: '#2E7D32', fontWeight: 700, height: 20, fontSize: '0.7rem' }} />
                </Box>
              }
            />
            <Tab
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  Rejected
                  <Chip label={rejected.length} size="small" sx={{ bgcolor: '#FFEBEE', color: '#C62828', fontWeight: 700, height: 20, fontSize: '0.7rem' }} />
                </Box>
              }
            />
          </Tabs>

          <TabPanel value={tab} index={0}>
            <DataTable columns={pendingColumns} rows={filterRows(pending)} />
          </TabPanel>
          <TabPanel value={tab} index={1}>
            <DataTable columns={approvedColumns} rows={filterRows(approved)} />
          </TabPanel>
          <TabPanel value={tab} index={2}>
            <DataTable columns={baseColumns} rows={filterRows(rejected)} />
          </TabPanel>
        </CardContent>
      </Card>

      <Snackbar open={snack.open} autoHideDuration={3000} onClose={() => setSnack((s) => ({ ...s, open: false }))} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="info" variant="filled" onClose={() => setSnack((s) => ({ ...s, open: false }))} sx={{ borderRadius: 2 }}>
          {snack.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Evaluation;
