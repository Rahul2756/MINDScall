import React, { useState } from 'react';
import { Box, Typography, Card, CardContent, Grid, Button, Tabs, Tab, Snackbar, Alert } from '@mui/material';
import { Download as DownloadIcon, BarChart as ChartIcon } from '@mui/icons-material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { monthlyData } from '../data/mockData';

const categoryData = [
  { name: 'Technology', value: 45 }, { name: 'Operations', value: 30 },
  { name: 'HR', value: 15 }, { name: 'Finance', value: 10 }
];
const COLORS = ['#0277BD', '#2E7D32', '#F57C00', '#6A1B9A'];

const Reports = () => {
  const [tab, setTab] = useState(0);
  const [snackbar, setSnackbar] = useState(false);

  const handleExport = () => setSnackbar(true);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 800 }}>Reports & Analytics</Typography>
          <Typography variant="caption" sx={{ color: '#78909C' }}>Generate and export workflow insights</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<DownloadIcon />} onClick={handleExport}>Excel</Button>
          <Button variant="outlined" startIcon={<DownloadIcon />} onClick={handleExport}>CSV</Button>
          <Button variant="contained" startIcon={<DownloadIcon />} onClick={handleExport}>PDF</Button>
        </Box>
      </Box>

      <Tabs value={tab} onChange={(e, v) => setTab(v)} sx={{ mb: 3, borderBottom: '1px solid #E0E0E0', '& .MuiTabs-indicator': { bgcolor: '#2E7D32' } }}>
        <Tab label="Submission Report" />
        <Tab label="Evaluation Report" />
        <Tab label="Approval Report" />
        <Tab label="Department Report" />
      </Tabs>

      {tab === 0 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Card sx={{ borderRadius: 3, height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <ChartIcon fontSize="small" sx={{ color: '#546E7A' }} /> Monthly Submissions
                </Typography>
                <Box sx={{ height: 350 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} />
                      <RechartsTooltip cursor={{ fill: '#F5F5F5' }} />
                      <Legend />
                      <Bar dataKey="submissions" name="Total Submissions" fill="#0277BD" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ borderRadius: 3, height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 3 }}>Category Distribution</Typography>
                <Box sx={{ height: 300 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="value">
                        {categoryData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                      </Pie>
                      <RechartsTooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {tab !== 0 && (
        <Card sx={{ borderRadius: 3, p: 4, textAlign: 'center' }}>
          <Typography variant="body1" sx={{ color: '#78909C' }}>Detailed charts for {['Submissions', 'Evaluations', 'Approvals', 'Departments'][tab]} will be rendered here.</Typography>
        </Card>
      )}

      <Snackbar open={snackbar} autoHideDuration={3000} onClose={() => setSnackbar(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert onClose={() => setSnackbar(false)} severity="success" sx={{ width: '100%' }}>Report successfully exported!</Alert>
      </Snackbar>
    </Box>
  );
};

export default Reports;
