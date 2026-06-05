// ─── Dashboard ───────────────────────────────────────────────────────────────
export const dashboardStats = [
  { id: 1, title: 'Total Ideas', value: 284, change: '+12%', trend: 'up', icon: 'Lightbulb', color: '#2E7D32', bg: '#E8F5E9' },
  { id: 2, title: 'Total Proposals', value: 156, change: '+8%', trend: 'up', icon: 'Description', color: '#0277BD', bg: '#E1F5FE' },
  { id: 3, title: 'Pending Evaluations', value: 43, change: '-3%', trend: 'down', icon: 'HourglassEmpty', color: '#F57C00', bg: '#FFF3E0' },
  { id: 4, title: 'Approved Items', value: 198, change: '+15%', trend: 'up', icon: 'CheckCircle', color: '#6A1B9A', bg: '#F3E5F5' },
];

export const recentActivities = [
  { id: 1, user: 'Rahul Sharma', action: 'Submitted new idea', item: 'Smart Traffic Management', date: '2026-06-05', status: 'Pending', avatar: 'RS' },
  { id: 2, user: 'Priya Nair', action: 'Approved proposal', item: 'Highway IoT Integration', date: '2026-06-04', status: 'Approved', avatar: 'PN' },
  { id: 3, user: 'Amit Verma', action: 'Scheduled meeting', item: 'Q3 Innovation Review', date: '2026-06-04', status: 'Scheduled', avatar: 'AV' },
  { id: 4, user: 'Sneha Joshi', action: 'Uploaded document', item: 'Toll Automation Proposal', date: '2026-06-03', status: 'Under Review', avatar: 'SJ' },
  { id: 5, user: 'Vikram Patel', action: 'Rejected proposal', item: 'Legacy System Upgrade', date: '2026-06-03', status: 'Rejected', avatar: 'VP' },
  { id: 6, user: 'Anita Desai', action: 'Added collaborator', item: 'Green Energy Initiative', date: '2026-06-02', status: 'In Progress', avatar: 'AD' },
  { id: 7, user: 'Karan Mehta', action: 'Submitted for evaluation', item: 'AI Road Monitoring', date: '2026-06-02', status: 'Pending', avatar: 'KM' },
];

export const monthlyData = [
  { month: 'Jan', ideas: 28, proposals: 14, approved: 10 },
  { month: 'Feb', ideas: 35, proposals: 20, approved: 15 },
  { month: 'Mar', ideas: 42, proposals: 25, approved: 19 },
  { month: 'Apr', ideas: 38, proposals: 22, approved: 17 },
  { month: 'May', ideas: 55, proposals: 31, approved: 24 },
  { month: 'Jun', ideas: 48, proposals: 28, approved: 22 },
];

// ─── Employees ───────────────────────────────────────────────────────────────
export const employees = [
  { id: 1, name: 'Rahul Sharma', dept: 'Technology', email: 'rahul.sharma@cubehighways.com', role: 'Sr. Engineer', status: 'Unassigned', avatar: 'RS' },
  { id: 2, name: 'Priya Nair', dept: 'Innovation', email: 'priya.nair@cubehighways.com', role: 'Innovation Lead', status: 'Assigned', avatar: 'PN' },
  { id: 3, name: 'Amit Verma', dept: 'Operations', email: 'amit.verma@cubehighways.com', role: 'Operations Manager', status: 'Pending', avatar: 'AV' },
  { id: 4, name: 'Sneha Joshi', dept: 'Research', email: 'sneha.joshi@cubehighways.com', role: 'Research Analyst', status: 'Assigned', avatar: 'SJ' },
  { id: 5, name: 'Vikram Patel', dept: 'Finance', email: 'vikram.patel@cubehighways.com', role: 'Finance Head', status: 'Unassigned', avatar: 'VP' },
  { id: 6, name: 'Anita Desai', dept: 'HR', email: 'anita.desai@cubehighways.com', role: 'HR Manager', status: 'Assigned', avatar: 'AD' },
  { id: 7, name: 'Karan Mehta', dept: 'Technology', email: 'karan.mehta@cubehighways.com', role: 'Software Architect', status: 'Pending', avatar: 'KM' },
  { id: 8, name: 'Divya Singh', dept: 'Legal', email: 'divya.singh@cubehighways.com', role: 'Legal Counsel', status: 'Unassigned', avatar: 'DS' },
  { id: 9, name: 'Rohan Gupta', dept: 'Infrastructure', email: 'rohan.gupta@cubehighways.com', role: 'Infra Lead', status: 'Assigned', avatar: 'RG' },
  { id: 10, name: 'Meera Pillai', dept: 'Analytics', email: 'meera.pillai@cubehighways.com', role: 'Data Scientist', status: 'Pending', avatar: 'MP' },
];

// ─── Evaluations ─────────────────────────────────────────────────────────────
export const evaluations = [
  { id: 1, title: 'Smart Traffic Management System', submitter: 'Rahul Sharma', dept: 'Technology', submitted: '2026-05-28', evaluator: 'Priya Nair', score: null, status: 'Pending', priority: 'High' },
  { id: 2, title: 'AI-Powered Road Damage Detection', submitter: 'Karan Mehta', dept: 'Technology', submitted: '2026-05-25', evaluator: 'Vikram Patel', score: null, status: 'Pending', priority: 'Medium' },
  { id: 3, title: 'Toll Automation Enhancement', submitter: 'Sneha Joshi', dept: 'Research', submitted: '2026-05-22', evaluator: 'Amit Verma', score: null, status: 'Pending', priority: 'High' },
  { id: 4, title: 'Green Energy Highway Initiative', submitter: 'Anita Desai', dept: 'HR', submitted: '2026-05-20', evaluator: 'Rohan Gupta', score: null, status: 'Pending', priority: 'Low' },
  { id: 5, title: 'Highway IoT Integration', submitter: 'Priya Nair', dept: 'Innovation', submitted: '2026-05-10', evaluator: 'Rahul Sharma', score: 87, status: 'Approved', priority: 'High' },
  { id: 6, title: 'Predictive Maintenance Platform', submitter: 'Rohan Gupta', dept: 'Infrastructure', submitted: '2026-05-08', evaluator: 'Sneha Joshi', score: 92, status: 'Approved', priority: 'High' },
  { id: 7, title: 'Driver Fatigue Monitoring', submitter: 'Meera Pillai', dept: 'Analytics', submitted: '2026-05-05', evaluator: 'Karan Mehta', score: 78, status: 'Approved', priority: 'Medium' },
  { id: 8, title: 'Legacy ERP Migration', submitter: 'Vikram Patel', dept: 'Finance', submitted: '2026-04-28', evaluator: 'Anita Desai', score: 45, status: 'Rejected', priority: 'Medium' },
  { id: 9, title: 'Manual Toll Booth Revamp', submitter: 'Divya Singh', dept: 'Legal', submitted: '2026-04-25', evaluator: 'Priya Nair', score: 38, status: 'Rejected', priority: 'Low' },
];

// ─── Meetings ────────────────────────────────────────────────────────────────
export const meetings = [
  { id: 1, name: 'Q3 Innovation Strategy Review', date: '2026-06-12', time: '10:00 AM', duration: '2h', attendees: ['Rahul S.', 'Priya N.', 'Amit V.'], location: 'Conference Room A', status: 'Scheduled', type: 'Strategy' },
  { id: 2, name: 'AI Roadmap Planning Session', date: '2026-06-15', time: '2:00 PM', duration: '1.5h', attendees: ['Karan M.', 'Sneha J.', 'Meera P.'], location: 'Virtual – Google Meet', status: 'Scheduled', type: 'Planning' },
  { id: 3, name: 'Stakeholder Alignment – Highway IoT', date: '2026-06-18', time: '11:00 AM', duration: '1h', attendees: ['Vikram P.', 'Anita D.', 'Rohan G.'], location: 'Boardroom', status: 'Upcoming', type: 'Stakeholder' },
  { id: 4, name: 'Monthly Innovation Town Hall', date: '2026-06-20', time: '3:00 PM', duration: '2h', attendees: ['All Dept.'], location: 'Auditorium', status: 'Upcoming', type: 'Town Hall' },
  { id: 5, name: 'Budget Review – Q2 Innovation Fund', date: '2026-06-22', time: '9:30 AM', duration: '1.5h', attendees: ['Vikram P.', 'Priya N.'], location: 'Finance Wing – Room 2', status: 'Upcoming', type: 'Finance' },
  { id: 6, name: 'Evaluation Committee Session – May', date: '2026-05-30', time: '10:00 AM', duration: '3h', attendees: ['All Evaluators'], location: 'Conference Room B', status: 'Completed', type: 'Evaluation' },
  { id: 7, name: 'Vendor Demo – IoT Sensors', date: '2026-05-28', time: '2:30 PM', duration: '1h', attendees: ['Rohan G.', 'Karan M.'], location: 'Virtual – Teams', status: 'Completed', type: 'Vendor' },
  { id: 8, name: 'Design Sprint – Traffic Analytics', date: '2026-05-25', time: '9:00 AM', duration: '4h', attendees: ['Meera P.', 'Sneha J.', 'Karan M.'], location: 'Innovation Lab', status: 'Completed', type: 'Design' },
];

// ─── Approvals ───────────────────────────────────────────────────────────────
export const approvals = [
  { id: 1, title: 'Smart Traffic Management System', requester: 'Rahul Sharma', dept: 'Technology', type: 'Project Approval', amount: '₹ 45,00,000', submitted: '2026-06-01', priority: 'High', status: 'Pending' },
  { id: 2, title: 'AI Road Monitoring Tools', requester: 'Karan Mehta', dept: 'Technology', type: 'Budget Request', amount: '₹ 12,00,000', submitted: '2026-06-02', priority: 'Medium', status: 'Pending' },
  { id: 3, title: 'Innovation Lab Equipment', requester: 'Sneha Joshi', dept: 'Research', type: 'Procurement', amount: '₹ 8,50,000', submitted: '2026-06-03', priority: 'Low', status: 'Pending' },
  { id: 4, title: 'External Consultant – AI Strategy', requester: 'Priya Nair', dept: 'Innovation', type: 'Vendor Approval', amount: '₹ 5,00,000', submitted: '2026-06-04', priority: 'High', status: 'Pending' },
  { id: 5, title: 'Highway IoT Integration', requester: 'Priya Nair', dept: 'Innovation', type: 'Project Approval', amount: '₹ 78,00,000', submitted: '2026-05-20', priority: 'High', status: 'Approved', approver: 'GM - Operations', approvedDate: '2026-05-25' },
  { id: 6, title: 'Predictive Maintenance Platform', requester: 'Rohan Gupta', dept: 'Infrastructure', type: 'Budget Request', amount: '₹ 32,00,000', submitted: '2026-05-15', priority: 'High', status: 'Approved', approver: 'CFO', approvedDate: '2026-05-22' },
  { id: 7, title: 'Driver Fatigue Monitoring', requester: 'Meera Pillai', dept: 'Analytics', type: 'Project Approval', amount: '₹ 18,00,000', submitted: '2026-05-10', priority: 'Medium', status: 'Approved', approver: 'GM - Technology', approvedDate: '2026-05-18' },
  { id: 8, title: 'Legacy ERP Migration', requester: 'Vikram Patel', dept: 'Finance', type: 'Project Approval', amount: '₹ 95,00,000', submitted: '2026-04-28', priority: 'High', status: 'Rejected', reason: 'Budget constraints – Q2 freeze', rejectedDate: '2026-05-05' },
  { id: 9, title: 'Manual Toll Booth Revamp', requester: 'Divya Singh', dept: 'Legal', type: 'Procurement', amount: '₹ 25,00,000', submitted: '2026-04-25', priority: 'Low', status: 'Rejected', reason: 'Not aligned with digital transformation roadmap', rejectedDate: '2026-05-02' },
];

export const notifications = [
  { id: 1, text: 'Rahul Sharma submitted a new idea', time: '2 min ago', read: false },
  { id: 2, text: 'Evaluation completed for Highway IoT', time: '1 hr ago', read: false },
  { id: 3, text: 'Meeting scheduled: Q3 Innovation Review', time: '3 hrs ago', read: true },
  { id: 4, text: 'Budget request approved by CFO', time: '1 day ago', read: true },
  { id: 5, text: 'New collaborator added to Green Energy Initiative', time: '2 days ago', read: true },
];
