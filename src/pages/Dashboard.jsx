import React from 'react';
import {
  Box, Grid, Typography, Card, CardContent, Avatar, Chip, Paper, Divider,
  LinearProgress, IconButton, Tooltip,
} from '@mui/material';
import {
  MoreVert as MoreIcon,
  ArrowUpward as ArrowUpIcon,
} from '@mui/icons-material';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as ReTooltip,
  Legend, ResponsiveContainer, AreaChart, Area,
} from 'recharts';
import DashboardCards from '../components/DashboardCards';
import DataTable, { StatusChip, UserCell } from '../components/DataTable';
import { recentActivities, monthlyData } from '../data/mockData';

const recentColumns = [
  {
    field: 'assignedTo',
    headerName: 'User',
    renderCell: (row) => <UserCell avatar={row.assignedTo && row.assignedTo !== 'Unassigned' ? row.assignedTo[0] : '?'} name={row.assignedTo} subtitle={row.stage} />,
  },
  { field: 'subId', headerName: 'Item / Idea' },
  { field: 'lastUpdated', headerName: 'Date' },
  {
    field: 'status',
    headerName: 'Status',
    renderCell: (row) => <StatusChip status={row.status} />,
  },
];

const progressItems = [
  { label: 'Ideas Submitted', value: 72, color: '#2E7D32' },
  { label: 'Under Evaluation', value: 45, color: '#F57C00' },
  { label: 'Approved & Active', value: 88, color: '#0277BD' },
  { label: 'Implementation Rate', value: 63, color: '#6A1B9A' },
];

const Dashboard = () => {
  return (
    <Box>
      {/* Welcome Banner */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1B5E20 0%, #2E7D32 50%, #388E3C 100%)',
          borderRadius: 3,
          p: 3,
          mb: 3,
          position: 'relative',
          overflow: 'hidden',
          '&::after': {
            content: '""',
            position: 'absolute',
            top: -40,
            right: -40,
            width: 200,
            height: 200,
            borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.05)',
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            bottom: -60,
            right: 80,
            width: 150,
            height: 150,
            borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.04)',
          },
        }}
      >
        <Typography variant="h5" sx={{ color: '#fff', fontWeight: 800, mb: 0.5 }}>
          Welcome back, Admin 👋
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)' }}>
          Here's what's happening in your innovation pipeline today — June 5, 2026
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
          {[
            { label: '12 New Ideas', color: '#A5D6A7' },
            { label: '3 Pending Reviews', color: '#FFCC02' },
            { label: '1 Meeting Today', color: '#80DEEA' },
          ].map((tag) => (
            <Chip
              key={tag.label}
              label={tag.label}
              size="small"
              sx={{ bgcolor: 'rgba(255,255,255,0.12)', color: tag.color, fontWeight: 600, fontSize: '0.75rem', border: `1px solid ${tag.color}30` }}
            />
          ))}
        </Box>
      </Box>

      {/* KPI Cards */}
      <DashboardCards />

      <Grid container spacing={3} sx={{ mt: 0.5 }}>
        {/* Bar Chart */}
        <Grid item xs={12} lg={8}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>Innovation Activity Overview</Typography>
                  <Typography variant="caption" sx={{ color: '#9E9E9E' }}>Monthly ideas, proposals & approvals</Typography>
                </Box>
                <Tooltip title="More options">
                  <IconButton size="small"><MoreIcon /></IconButton>
                </Tooltip>
              </Box>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={monthlyData} barGap={4} barSize={14}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" vertical={false} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9E9E9E' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9E9E9E' }} />
                  <ReTooltip
                    contentStyle={{ borderRadius: 10, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.12)', fontSize: 12 }}
                  />
                  <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
                  <Bar dataKey="submissions" name="Submissions" fill="#4CAF50" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="evaluations" name="Evaluations" fill="#2196F3" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="approvals" name="Approvals" fill="#FF9800" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Progress Panel */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>Pipeline Progress</Typography>
              <Typography variant="caption" sx={{ color: '#9E9E9E' }}>Current quarter performance</Typography>
              <Box sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
                {progressItems.map((item) => (
                  <Box key={item.label}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.8 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#37474F' }}>{item.label}</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: item.color }}>{item.value}%</Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={item.value}
                      sx={{
                        bgcolor: `${item.color}20`,
                        '& .MuiLinearProgress-bar': { bgcolor: item.color, borderRadius: 4 },
                      }}
                    />
                  </Box>
                ))}
              </Box>

              <Divider sx={{ my: 2.5 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#2E7D32' }}>94%</Typography>
                  <Typography variant="caption" sx={{ color: '#9E9E9E' }}>On Track</Typography>
                </Box>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#F57C00' }}>6%</Typography>
                  <Typography variant="caption" sx={{ color: '#9E9E9E' }}>At Risk</Typography>
                </Box>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#0277BD' }}>Q2</Typography>
                  <Typography variant="caption" sx={{ color: '#9E9E9E' }}>Current Quarter</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Area Chart */}
        <Grid item xs={12}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>Recent Activities</Typography>
                  <Typography variant="caption" sx={{ color: '#9E9E9E' }}>Latest innovation submissions and updates</Typography>
                </Box>
                <Chip label="Live" size="small" sx={{ bgcolor: '#E8F5E9', color: '#2E7D32', fontWeight: 700, fontSize: '0.72rem' }} />
              </Box>
              <DataTable columns={recentColumns} rows={recentActivities} rowsPerPageDefault={5} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
