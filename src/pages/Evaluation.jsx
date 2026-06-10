import React, { useState } from 'react';
import {
  Box, Card, CardContent, Typography, Grid, Button, Drawer, IconButton,
  Chip, Dialog, DialogTitle, DialogContent, DialogActions, FormControl,
  InputLabel, Select, MenuItem, TextField
} from '@mui/material';
import {
  Close as CloseIcon, HourglassEmpty as PendingIcon, RateReview as ReviewIcon,
  CheckCircle as ApprovedIcon, Cancel as RejectedIcon, PictureAsPdf as PdfIcon
} from '@mui/icons-material';
import DataTable, { StatusChip, SLACell } from '../components/DataTable';
import AuditTrail from '../components/AuditTrail';
import DiscussionBoard from '../components/DiscussionBoard';
import { evaluations } from '../data/mockData';

const Evaluation = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedEval, setSelectedEval] = useState(null);
  const [rejectDialog, setRejectDialog] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [evalData, setEvalData] = useState(evaluations);

  const pending = evalData.filter(e => e.status === 'Pending');
  const reviewing = evalData.filter(e => e.status === 'Under Review');
  const approved = evalData.filter(e => e.status === 'Approved');
  const rejected = evalData.filter(e => e.status === 'Rejected');

  const handleOpenDetails = (row) => {
    setSelectedEval(row);
    setDrawerOpen(true);
  };

  const handleAddComment = (text) => {
    const newComment = { user: 'Admin User', time: 'Just now', text };
    setEvalData(prev => prev.map(e => e.id === selectedEval.id ? { ...e, comments: [...e.comments, newComment] } : e));
    setSelectedEval(prev => ({ ...prev, comments: [...prev.comments, newComment] }));
  };

  const handleReject = () => {
    setRejectDialog(false);
    setDrawerOpen(false);
    setRejectReason('');
  };

  const columns = [
    { field: 'id', headerName: 'Eval ID', renderCell: (row) => <Typography variant="caption" sx={{ fontWeight: 700 }}>{row.id}</Typography> },
    { field: 'submissionId', headerName: 'Sub ID', renderCell: (row) => <Typography variant="caption" sx={{ color: '#546E7A' }}>{row.submissionId}</Typography> },
    { field: 'title', headerName: 'Title' },
    { field: 'evaluator', headerName: 'Reviewer' },
    { field: 'status', headerName: 'Status', renderCell: (row) => <StatusChip status={row.status} /> },
    { field: 'slaDays', headerName: 'SLA', renderCell: (row) => <SLACell days={row.slaDays} status={row.slaStatus} /> },
    { field: 'actions', headerName: 'Actions', renderCell: (row) => (
        <Button size="small" variant="contained" onClick={() => handleOpenDetails(row)} sx={{ fontSize: '0.7rem' }}>Review</Button>
      )
    },
  ];

  return (
    <Box>
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {[
          { label: 'Pending Review', count: pending.length, color: '#F57C00', bg: '#FFF3E0', icon: <PendingIcon /> },
          { label: 'Under Review', count: reviewing.length, color: '#0277BD', bg: '#E1F5FE', icon: <ReviewIcon /> },
          { label: 'Approved', count: approved.length, color: '#2E7D32', bg: '#E8F5E9', icon: <ApprovedIcon /> },
          { label: 'Rejected', count: rejected.length, color: '#C62828', bg: '#FFEBEE', icon: <RejectedIcon /> },
        ].map((s) => (
          <Grid item xs={6} sm={3} key={s.label}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ width: 48, height: 48, bgcolor: s.bg, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>
                  {s.icon}
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: s.color }}>{s.count}</Typography>
                  <Typography variant="body2" sx={{ color: '#78909C', fontWeight: 600, fontSize: '0.75rem' }}>{s.label}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card sx={{ borderRadius: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Evaluation Queue</Typography>
          <DataTable columns={columns} rows={evalData} />
        </CardContent>
      </Card>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)} PaperProps={{ sx: { width: { xs: '100%', md: 600 }, bgcolor: '#F8FAFC' } }}>
        {selectedEval && (
          <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Box sx={{ p: 3, bgcolor: '#FFFFFF', borderBottom: '1px solid #E0E0E0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>Evaluation Review</Typography>
                <Typography variant="caption" sx={{ color: '#546E7A' }}>{selectedEval.id} • {selectedEval.title}</Typography>
              </Box>
              <IconButton onClick={() => setDrawerOpen(false)}><CloseIcon /></IconButton>
            </Box>

            <Box sx={{ flex: 1, overflowY: 'auto', p: 3 }}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Card sx={{ p: 2, borderRadius: 2, border: '1px solid #E0E0E0', boxShadow: 'none' }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Submission Information</Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}><Typography variant="caption" sx={{ color: '#9E9E9E' }}>Submitter</Typography><Typography variant="body2">{selectedEval.submitter} ({selectedEval.dept})</Typography></Grid>
                      <Grid item xs={6}><Typography variant="caption" sx={{ color: '#9E9E9E' }}>SLA</Typography><Box mt={0.5}><SLACell days={selectedEval.slaDays} status={selectedEval.slaStatus} /></Box></Grid>
                    </Grid>
                  </Card>
                </Grid>

                {selectedEval.attachments?.length > 0 && (
                  <Grid item xs={12}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5 }}>Abstract</Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      {selectedEval.attachments.map((att, i) => (
                        <Chip key={i} icon={<PdfIcon />} label={att.name} variant="outlined" clickable />
                      ))}
                    </Box>
                  </Grid>
                )}

                <Grid item xs={12}>
                  <DiscussionBoard comments={selectedEval.comments} onAddComment={handleAddComment} />
                </Grid>

                <Grid item xs={12}>
                  <AuditTrail history={selectedEval.history} />
                </Grid>

                {selectedEval.status !== 'Approved' && selectedEval.status !== 'Rejected' && (
                  <Grid item xs={12}>
                    <Card sx={{ p: 2, borderRadius: 2, border: '1px solid #E0E0E0', boxShadow: 'none', bgcolor: '#FFFFFF' }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5 }}>Additional Comments</Typography>
                      <Grid container spacing={1.5}>
                        <Grid item xs={12} sm={4}>
                          <Button fullWidth variant="contained" color="success" onClick={() => setDrawerOpen(false)}>Approve</Button>
                        </Grid>
                        <Grid item xs={12} sm={4}>
                          <Button fullWidth variant="contained" color="error" onClick={() => setRejectDialog(true)}>Reject</Button>
                        </Grid>
                        <Grid item xs={12} sm={4}>
                          <Button fullWidth variant="outlined" color="warning" sx={{ borderWidth: 2 }}>Need More Info</Button>
                        </Grid>
                      </Grid>
                    </Card>
                  </Grid>
                )}
              </Grid>
            </Box>
          </Box>
        )}
      </Drawer>

      <Dialog open={rejectDialog} onClose={() => setRejectDialog(false)} PaperProps={{ sx: { borderRadius: 3, minWidth: 400 } }}>
        <DialogTitle sx={{ fontWeight: 700, color: '#C62828' }}>Reject Evaluation</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ mb: 2 }}>Please select a mandatory rejection reason.</Typography>
          <FormControl fullWidth size="small" sx={{ mb: 2 }}>
            <InputLabel>Rejection Reason</InputLabel>
            <Select value={rejectReason} label="Rejection Reason" onChange={(e) => setRejectReason(e.target.value)}>
              <MenuItem value="Duplicate Submission">Duplicate Submission</MenuItem>
              <MenuItem value="Not Feasible">Not Feasible</MenuItem>
              <MenuItem value="Budget Constraint">Budget Constraint</MenuItem>
              <MenuItem value="Insufficient Details">Insufficient Details</MenuItem>
              <MenuItem value="Policy Restriction">Policy Restriction</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </Select>
          </FormControl>
          {rejectReason === 'Other' && <TextField fullWidth size="small" label="Specify Reason" multiline rows={2} />}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setRejectDialog(false)}>Cancel</Button>
          <Button variant="contained" color="error" disabled={!rejectReason} onClick={handleReject}>Confirm Rejection</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Evaluation;
