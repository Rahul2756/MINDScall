import React, { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, TextField, InputAdornment,
  Avatar, Chip, Button, Divider, Radio, RadioGroup, FormControlLabel,
  Snackbar, Alert, Badge, Tooltip, IconButton,
} from '@mui/material';
import {
  Search as SearchIcon,
  Email as EmailIcon,
  CheckCircle as AssignedIcon,
  HourglassEmpty as PendingIcon,
  PersonOff as UnassignedIcon,
  Send as SendIcon,
  FilterList as FilterIcon,
} from '@mui/icons-material';
import { employees } from '../data/mockData';

const statusConfig = {
  Assigned: { color: '#2E7D32', bg: '#E8F5E9', icon: <AssignedIcon sx={{ fontSize: 16 }} /> },
  Pending: { color: '#F57C00', bg: '#FFF3E0', icon: <PendingIcon sx={{ fontSize: 16 }} /> },
  Unassigned: { color: '#546E7A', bg: '#ECEFF1', icon: <UnassignedIcon sx={{ fontSize: 16 }} /> },
};

const templates = [
  { id: 't1', label: 'Evaluation Request', body: 'Dear {name},\n\nYou have been assigned to evaluate the recent innovation submissions. Please review and provide your feedback by the end of this week.\n\nBest regards,\nCubeTech Innovation Team' },
  { id: 't2', label: 'Meeting Invite', body: 'Dear {name},\n\nYou are invited to attend the upcoming Innovation Review Meeting. Please confirm your availability.\n\nBest regards,\nCubeTech Innovation Team' },
  { id: 't3', label: 'Approval Notification', body: 'Dear {name},\n\nWe are pleased to inform you that your proposal has been approved. Next steps will be shared shortly.\n\nBest regards,\nCubeTech Innovation Team' },
];

const AutoAssignEmail = () => {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [template, setTemplate] = useState('t1');
  const [snack, setSnack] = useState({ open: false, msg: '', type: 'success' });
  const [filter, setFilter] = useState('All');

  const filtered = employees.filter((e) => {
    const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.dept.toLowerCase().includes(search.toLowerCase()) ||
      e.email.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || e.status === filter;
    return matchesSearch && matchesFilter;
  });

  const handleAssign = () => {
    if (!selected) {
      setSnack({ open: true, msg: 'Please select an employee first.', type: 'warning' });
      return;
    }
    setSnack({ open: true, msg: `Email successfully assigned to ${selected.name}!`, type: 'success' });
  };

  const selectedTemplate = templates.find((t) => t.id === template);
  const emailBody = selected ? selectedTemplate?.body.replace('{name}', selected.name.split(' ')[0]) : selectedTemplate?.body;

  const counts = {
    Assigned: employees.filter((e) => e.status === 'Assigned').length,
    Pending: employees.filter((e) => e.status === 'Pending').length,
    Unassigned: employees.filter((e) => e.status === 'Unassigned').length,
  };

  return (
    <Box>
      {/* Status Cards */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {Object.entries(counts).map(([status, count]) => {
          const cfg = statusConfig[status];
          return (
            <Grid item xs={12} sm={4} key={status}>
              <Card
                onClick={() => setFilter(filter === status ? 'All' : status)}
                sx={{
                  borderRadius: 3,
                  cursor: 'pointer',
                  border: filter === status ? `2px solid ${cfg.color}` : '2px solid transparent',
                  transition: 'all 0.2s ease',
                  '&:hover': { transform: 'translateY(-2px)', boxShadow: 3 },
                }}
              >
                <CardContent sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar sx={{ bgcolor: cfg.bg, color: cfg.color, width: 48, height: 48, borderRadius: 2 }}>
                    {React.cloneElement(cfg.icon, { sx: { fontSize: 22 } })}
                  </Avatar>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: cfg.color }}>{count}</Typography>
                    <Typography variant="body2" sx={{ color: '#78909C', fontWeight: 600 }}>{status}</Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Grid container spacing={3}>
        {/* Employee List */}
        <Grid item xs={12} lg={5}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent sx={{ p: 2.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Employee Directory</Typography>
              <TextField
                fullWidth
                size="small"
                placeholder="Search by name, department, email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: '#9E9E9E', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 1.5 }}
              />

              <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                {['All', 'Assigned', 'Pending', 'Unassigned'].map((f) => (
                  <Chip
                    key={f}
                    label={f}
                    size="small"
                    onClick={() => setFilter(f)}
                    sx={{
                      fontWeight: 600,
                      fontSize: '0.72rem',
                      bgcolor: filter === f ? '#2E7D32' : '#F5F5F5',
                      color: filter === f ? '#fff' : '#546E7A',
                      cursor: 'pointer',
                    }}
                  />
                ))}
              </Box>

              <Box sx={{ maxHeight: 440, overflowY: 'auto', pr: 0.5 }}>
                {filtered.map((emp) => {
                  const cfg = statusConfig[emp.status];
                  const isSelected = selected?.id === emp.id;
                  return (
                    <Box
                      key={emp.id}
                      onClick={() => setSelected(isSelected ? null : emp)}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        p: 1.5,
                        borderRadius: 2,
                        mb: 1,
                        cursor: 'pointer',
                        border: `1px solid ${isSelected ? '#2E7D32' : '#F0F0F0'}`,
                        bgcolor: isSelected ? '#F1F8E9' : '#FAFAFA',
                        transition: 'all 0.2s ease',
                        '&:hover': { bgcolor: isSelected ? '#E8F5E9' : '#F5F5F5', borderColor: '#B0BEC5' },
                      }}
                    >
                      <Avatar sx={{ background: 'linear-gradient(135deg, #2E7D32, #66BB6A)', width: 38, height: 38, fontSize: '0.75rem', fontWeight: 700 }}>
                        {emp.avatar}
                      </Avatar>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#212121' }} noWrap>{emp.name}</Typography>
                        <Typography variant="caption" sx={{ color: '#78909C' }} noWrap>{emp.dept} · {emp.role}</Typography>
                      </Box>
                      <Chip
                        label={emp.status}
                        size="small"
                        sx={{ bgcolor: cfg.bg, color: cfg.color, fontWeight: 600, fontSize: '0.68rem', height: 22 }}
                      />
                    </Box>
                  );
                })}
                {filtered.length === 0 && (
                  <Typography variant="body2" sx={{ color: '#9E9E9E', textAlign: 'center', py: 4 }}>
                    No employees found
                  </Typography>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Email Assignment */}
        <Grid item xs={12} lg={7}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent sx={{ p: 2.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>Email Assignment</Typography>
              <Typography variant="body2" sx={{ color: '#78909C', mb: 2.5 }}>
                Select an employee from the list, choose a template, and assign.
              </Typography>

              {/* Selected Employee */}
              {selected ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, bgcolor: '#F1F8E9', borderRadius: 2, mb: 2.5, border: '1px solid #C8E6C9' }}>
                  <Avatar sx={{ background: 'linear-gradient(135deg, #2E7D32, #66BB6A)', width: 44, height: 44, fontSize: '0.8rem', fontWeight: 700 }}>
                    {selected.avatar}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{selected.name}</Typography>
                    <Typography variant="caption" sx={{ color: '#546E7A' }}>{selected.email}</Typography>
                  </Box>
                  <Chip label="Selected" size="small" sx={{ bgcolor: '#2E7D32', color: '#fff', fontWeight: 700 }} />
                </Box>
              ) : (
                <Box sx={{ p: 2, bgcolor: '#FAFAFA', borderRadius: 2, mb: 2.5, border: '1px dashed #CFD8DC', textAlign: 'center' }}>
                  <Typography variant="body2" sx={{ color: '#9E9E9E' }}>← Select an employee to assign email</Typography>
                </Box>
              )}

              {/* Template Select */}
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5 }}>Email Template</Typography>
              <RadioGroup value={template} onChange={(e) => setTemplate(e.target.value)}>
                <Grid container spacing={1.5} sx={{ mb: 2 }}>
                  {templates.map((t) => (
                    <Grid item xs={12} sm={4} key={t.id}>
                      <Box
                        onClick={() => setTemplate(t.id)}
                        sx={{
                          p: 1.5,
                          borderRadius: 2,
                          border: `1.5px solid ${template === t.id ? '#2E7D32' : '#E0E0E0'}`,
                          bgcolor: template === t.id ? '#F1F8E9' : '#FAFAFA',
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                          '&:hover': { borderColor: '#4CAF50' },
                        }}
                      >
                        <FormControlLabel
                          value={t.id}
                          control={<Radio size="small" sx={{ color: '#2E7D32', '&.Mui-checked': { color: '#2E7D32' } }} />}
                          label={<Typography variant="caption" sx={{ fontWeight: 600 }}>{t.label}</Typography>}
                          sx={{ m: 0 }}
                        />
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </RadioGroup>

              {/* Email Preview */}
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Email Preview</Typography>
              <Box sx={{ bgcolor: '#F9FAFB', borderRadius: 2, p: 2, border: '1px solid #E8EAED', mb: 1 }}>
                <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                  <Typography variant="caption" sx={{ color: '#9E9E9E', width: 36 }}>To:</Typography>
                  <Typography variant="caption" sx={{ color: '#212121', fontWeight: 600 }}>
                    {selected ? selected.email : 'Select an employee...'}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, mb: 1.5 }}>
                  <Typography variant="caption" sx={{ color: '#9E9E9E', width: 36 }}>Sub:</Typography>
                  <Typography variant="caption" sx={{ color: '#212121', fontWeight: 600 }}>
                    {selectedTemplate?.label} — CubeTech Innovation Portal
                  </Typography>
                </Box>
                <Divider sx={{ mb: 1.5 }} />
                <Typography variant="caption" sx={{ color: '#546E7A', whiteSpace: 'pre-line', lineHeight: 1.8, display: 'block' }}>
                  {emailBody}
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
                <Button variant="outlined" onClick={() => setSelected(null)} sx={{ borderColor: '#CFD8DC', color: '#546E7A' }}>
                  Clear
                </Button>
                <Button
                  variant="contained"
                  startIcon={<SendIcon />}
                  onClick={handleAssign}
                  disabled={!selected}
                >
                  Assign & Send Email
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Snackbar open={snack.open} autoHideDuration={4000} onClose={() => setSnack((s) => ({ ...s, open: false }))} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity={snack.type} variant="filled" onClose={() => setSnack((s) => ({ ...s, open: false }))} sx={{ borderRadius: 2 }}>
          {snack.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default AutoAssignEmail;
