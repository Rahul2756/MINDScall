import React, { useState, useCallback } from 'react';
import {
  Box, Card, CardContent, Typography, TextField, Button,
  FormControl, InputLabel, Select, MenuItem, RadioGroup, FormControlLabel,
  Radio, Stepper, Step, StepLabel, LinearProgress, Divider, Snackbar, Alert,
  Grid, Paper, Fade, Dialog, DialogTitle, DialogContent, DialogActions,
  List, ListItem, ListItemIcon, ListItemText, IconButton
} from '@mui/material';
import {
  Send as SendIcon, Save as SaveIcon, CheckCircle as CheckIcon,
  CloudUpload as UploadIcon, Delete as DeleteIcon,
  PictureAsPdf as PdfIcon, Description as DocIcon,
  InsertDriveFile as FileIcon, Visibility as ViewIcon,
  EmojiObjects as IdeaIcon, Assignment as ProposalIcon
} from '@mui/icons-material';
import { useDropzone } from 'react-dropzone';

// ─── Constants ───────────────────────────────────────────────────────────────
const DEPARTMENTS = [
  { id: 'eng', label: 'Engineering & Technology' },
  { id: 'mfg', label: 'Manufacturing & Operations' },
  { id: 'quality', label: 'Quality Assurance' },
  { id: 'hr', label: 'Human Resources' },
];

const SUB_DEPARTMENTS = {
  eng: [{ id: 'sw', label: 'Software Engineering' }, { id: 'hw', label: 'Hardware Engineering' }, { id: 'rd', label: 'Research & Development' }],
  mfg: [{ id: 'assm', label: 'Assembly Line' }, { id: 'pack', label: 'Packaging' }],
  quality: [{ id: 'qc', label: 'Quality Control' }, { id: 'qa', label: 'Quality Audit' }],
  hr: [{ id: 'ta', label: 'Talent Acquisition' }, { id: 'er', label: 'Employee Relations' }],
};

const SUB_SUB_DEPARTMENTS = {
  sw: [{ id: 'fe', label: 'Frontend' }, { id: 'be', label: 'Backend' }, { id: 'devops', label: 'DevOps' }],
  hw: [{ id: 'pcb', label: 'PCB Design' }, { id: 'mech', label: 'Mechanical' }],
  rd: [{ id: 'proto', label: 'Prototyping' }, { id: 'lab', label: 'Testing Lab' }],
  assm: [{ id: 'a1', label: 'Line 1' }, { id: 'a2', label: 'Line 2' }],
};

const CLASSIFICATIONS = [
  'Process Improvement', 'Product Development', 'Innovation',
  'Automation', 'Cost Saving', 'Quality Improvement'
];

const STEPS = [
  'Submission Type', 'Employee Information', 'Organization Details',
  'Classification', 'Management Information', 'Submission Details', 'Attachments'
];

// ─── File Upload Zone ────────────────────────────────────────────────────────
const getFileIcon = (name) => {
  const ext = name.split('.').pop().toLowerCase();
  if (ext === 'pdf') return <PdfIcon sx={{ color: '#C62828' }} />;
  if (['doc', 'docx'].includes(ext)) return <DocIcon sx={{ color: '#0277BD' }} />;
  if (['ppt', 'pptx'].includes(ext)) return <FileIcon sx={{ color: '#E65100' }} />;
  if (['xls', 'xlsx'].includes(ext)) return <FileIcon sx={{ color: '#2E7D32' }} />;
  return <FileIcon sx={{ color: '#546E7A' }} />;
};

const formatSize = b => b < 1024 ? `${b} B` : b < 1048576 ? `${(b / 1024).toFixed(1)} KB` : `${(b / 1048576).toFixed(1)} MB`;

function FileZone({ files, setFiles }) {
  const onDrop = useCallback(accepted => {
    const newFiles = accepted.map(f => Object.assign(f, { preview: URL.createObjectURL(f) }));
    setFiles(prev => [...prev, ...newFiles]);
  }, [setFiles]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/vnd.ms-powerpoint': ['.ppt'],
      'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx']
    },
    maxSize: 10 * 1024 * 1024
  });

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <Box>
      <Box {...getRootProps()} sx={{ border: `2px dashed ${isDragActive ? '#0277BD' : '#CBD5E1'}`, borderRadius: 2, p: 4, textAlign: 'center', cursor: 'pointer', bgcolor: isDragActive ? '#E1F5FE' : '#FAFAFA', transition: 'all 0.2s', '&:hover': { borderColor: '#0277BD', bgcolor: '#E1F5FE' } }}>
        <input {...getInputProps()} />
        <UploadIcon sx={{ color: isDragActive ? '#0277BD' : '#94A3B8', fontSize: 40, mb: 1 }} />
        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: isDragActive ? '#0277BD' : '#374151' }}>{isDragActive ? 'Drop files here…' : 'Drag & drop files here'}</Typography>
        <Typography variant="caption" sx={{ color: '#64748B' }}>Supported: PDF, DOCX, PPTX, XLSX (Max 10MB)</Typography>
      </Box>
      {files.length > 0 && (
        <List dense sx={{ mt: 2 }}>
          {files.map((f, i) => (
            <ListItem key={i} sx={{ bgcolor: '#fff', borderRadius: 2, mb: 1, border: '1px solid #E2E8F0' }} secondaryAction={
              <IconButton size="small" onClick={() => removeFile(i)}><DeleteIcon sx={{ fontSize: 18, color: '#EF4444' }} /></IconButton>
            }>
              <ListItemIcon sx={{ minWidth: 36 }}>{getFileIcon(f.name)}</ListItemIcon>
              <ListItemText primary={f.name} secondary={formatSize(f.size)} primaryTypographyProps={{ fontSize: '0.85rem', fontWeight: 600 }} />
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────
const PublicForm = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    submissionType: '', name: '', dob: '', employeeCode: '', department: '', subDepartment: '', subSubDepartment: '',
    classification: '', managerName: '', managerEmail: '', hodName: '', hodEmail: '', title: '', abstract: ''
  });
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [snack, setSnack] = useState({ open: false, msg: '', type: 'info' });
  const [submitted, setSubmitted] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  const subDepts = formData.department ? (SUB_DEPARTMENTS[formData.department] || []) : [];
  const subSubDepts = formData.subDepartment ? (SUB_SUB_DEPARTMENTS[formData.subDepartment] || []) : [];

  const wordCount = formData.abstract.trim() ? formData.abstract.trim().split(/\s+/).length : 0;

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }));

    // Reset dependents
    if (field === 'department') setFormData(prev => ({ ...prev, subDepartment: '', subSubDepartment: '' }));
    if (field === 'subDepartment') setFormData(prev => ({ ...prev, subSubDepartment: '' }));
  };

  const validateStep = (step) => {
    const newErrors = {};
    if (step === 0 && !formData.submissionType) newErrors.submissionType = 'Please select a submission type';
    if (step === 1) {
      if (!formData.name) newErrors.name = 'Name is required';
      if (!formData.dob) newErrors.dob = 'Date of birth is required';
      if (!formData.employeeCode) newErrors.employeeCode = 'Employee code is required';
    }
    if (step === 2) {
      if (!formData.department) newErrors.department = 'Department is required';
      if (subDepts.length > 0 && !formData.subDepartment) newErrors.subDepartment = 'Sub department is required';
      if (subSubDepts.length > 0 && !formData.subSubDepartment) newErrors.subSubDepartment = 'Sub sub department is required';
    }
    if (step === 3 && !formData.classification) newErrors.classification = 'Classification is required';
    if (step === 4) {
      if (!formData.managerName) newErrors.managerName = 'Reporting Manager Name is required';
      if (!formData.managerEmail || !/\S+@\S+\.\S+/.test(formData.managerEmail)) newErrors.managerEmail = 'Valid email is required';
      if (!formData.hodName) newErrors.hodName = 'HOD Name is required';
      if (!formData.hodEmail || !/\S+@\S+\.\S+/.test(formData.hodEmail)) newErrors.hodEmail = 'Valid email is required';
    }
    if (step === 5) {
      if (!formData.title) newErrors.title = 'Title is required';
      if (!formData.abstract) newErrors.abstract = 'Abstract is required';
      else if (wordCount > 200) newErrors.abstract = 'Abstract cannot exceed 200 words';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(activeStep)) {
      setActiveStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setSnack({ open: true, msg: 'Please complete all required fields correctly.', type: 'error' });
    }
  };

  const handleBack = () => {
    setActiveStep(prev => prev - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = () => {
    if (validateStep(activeStep)) {
      setPreviewOpen(false);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (submitted) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#F3F4F6', p: 3 }}>
        <Card sx={{ maxWidth: 500, p: 5, textAlign: 'center', borderRadius: 4, boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }}>
          <CheckIcon sx={{ fontSize: 80, color: '#10B981', mb: 2 }} />
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, color: '#111827' }}>Submission Successful!</Typography>
          <Typography variant="body1" sx={{ color: '#4B5563', mb: 4 }}>Thank you for submitting your {formData.submissionType || 'idea'}. A confirmation email has been sent to you.</Typography>
          <Button variant="contained" onClick={() => window.location.reload()} size="large" sx={{ borderRadius: 2, px: 4, py: 1.5, fontWeight: 700, bgcolor: '#0277BD' }}>Submit Another</Button>
        </Card>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#F9FAFB', pb: 10 }}>
      {/* Header */}
      <Box sx={{ bgcolor: '#0277BD', color: '#fff', py: 3, px: 3, mb: -8 }}>
        <Box sx={{ maxWidth: 800, mx: 'auto' }}>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 0.5 }}>CubeTech Innovation Portal</Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>Share your ideas and proposals to drive organizational growth.</Typography>
        </Box>
      </Box>

      {/* Main Form Container */}
      <Box sx={{ maxWidth: 800, mx: 'auto', px: 2, pt: 4, position: 'relative', zIndex: 10 }}>
        <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', overflow: 'hidden' }}>

          {/* Progress */}
          <Box sx={{ bgcolor: '#fff', p: 3, borderBottom: '1px solid #E5E7EB' }}>
            <Typography variant="subtitle2" sx={{ color: '#0277BD', fontWeight: 700, mb: 1 }}>Step {activeStep + 1} of {STEPS.length}</Typography>
            <LinearProgress variant="determinate" value={((activeStep + 1) / STEPS.length) * 100} sx={{ height: 6, borderRadius: 3, bgcolor: '#E0F2FE', '& .MuiLinearProgress-bar': { bgcolor: '#0277BD', borderRadius: 3 } }} />
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#1F2937', mt: 2 }}>{STEPS[activeStep]}</Typography>
          </Box>

          <CardContent sx={{ p: { xs: 3, md: 5 }, minHeight: 400 }}>
            {/* Step 1 */}
            {activeStep === 0 && (
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 3 }}>What type of submission is this? <span style={{ color: '#EF4444' }}>*</span></Typography>
                <Grid container spacing={3}>
                  {['Idea', 'Proposal'].map((type) => (
                    <Grid item xs={12} sm={6} key={type}>
                      <Paper elevation={0} onClick={() => handleChange('submissionType', type)} sx={{ p: 3, border: `2px solid ${formData.submissionType === type ? '#0277BD' : '#E5E7EB'}`, borderRadius: 3, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', transition: 'all 0.2s', bgcolor: formData.submissionType === type ? '#F0F9FF' : '#fff', '&:hover': { borderColor: '#0277BD', bgcolor: '#F0F9FF' } }}>
                        {type === 'Idea' ? <IdeaIcon sx={{ fontSize: 48, color: formData.submissionType === type ? '#0277BD' : '#9CA3AF', mb: 2 }} /> : <ProposalIcon sx={{ fontSize: 48, color: formData.submissionType === type ? '#0277BD' : '#9CA3AF', mb: 2 }} />}
                        <Typography variant="h6" sx={{ fontWeight: 700, color: formData.submissionType === type ? '#0277BD' : '#4B5563' }}>{type}</Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
                {errors.submissionType && <Typography color="error" variant="caption" sx={{ display: 'block', mt: 2 }}>{errors.submissionType}</Typography>}
              </Box>
            )}

            {/* Step 2 */}
            {activeStep === 1 && (
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#374151' }}>Employee Name <span style={{ color: '#EF4444' }}>*</span></Typography>
                  <TextField fullWidth placeholder="Your full name" value={formData.name} onChange={e => handleChange('name', e.target.value)} error={!!errors.name} helperText={errors.name} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#374151' }}>Date of Birth <span style={{ color: '#EF4444' }}>*</span></Typography>
                  <TextField fullWidth type="date" value={formData.dob} onChange={e => handleChange('dob', e.target.value)} error={!!errors.dob} helperText={errors.dob} InputLabelProps={{ shrink: true }} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#374151' }}>Employee Code <span style={{ color: '#EF4444' }}>*</span></Typography>
                  <TextField fullWidth placeholder="e.g. EMP-1029" value={formData.employeeCode} onChange={e => handleChange('employeeCode', e.target.value)} error={!!errors.employeeCode} helperText={errors.employeeCode} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                </Grid>
              </Grid>
            )}

            {/* Step 3 */}
            {activeStep === 2 && (
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#374151' }}>Department <span style={{ color: '#EF4444' }}>*</span></Typography>
                  <FormControl fullWidth error={!!errors.department}>
                    <Select value={formData.department} onChange={e => handleChange('department', e.target.value)} displayEmpty sx={{ borderRadius: 2 }}>
                      <MenuItem value="" disabled>Select Department</MenuItem>
                      {DEPARTMENTS.map(d => <MenuItem key={d.id} value={d.id}>{d.label}</MenuItem>)}
                    </Select>
                    {errors.department && <Typography color="error" variant="caption" sx={{ mt: 0.5, ml: 1.5 }}>{errors.department}</Typography>}
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: !formData.department ? '#9CA3AF' : '#374151' }}>Sub Department {subDepts.length > 0 && <span style={{ color: '#EF4444' }}>*</span>}</Typography>
                  <FormControl fullWidth error={!!errors.subDepartment} disabled={!formData.department || subDepts.length === 0}>
                    <Select value={formData.subDepartment} onChange={e => handleChange('subDepartment', e.target.value)} displayEmpty sx={{ borderRadius: 2, bgcolor: (!formData.department || subDepts.length === 0) ? '#F3F4F6' : '#fff' }}>
                      <MenuItem value="" disabled>{!formData.department ? 'Select Department first' : subDepts.length === 0 ? 'No sub departments' : 'Select Sub Department'}</MenuItem>
                      {subDepts.map(d => <MenuItem key={d.id} value={d.id}>{d.label}</MenuItem>)}
                    </Select>
                    {errors.subDepartment && <Typography color="error" variant="caption" sx={{ mt: 0.5, ml: 1.5 }}>{errors.subDepartment}</Typography>}
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: !formData.subDepartment ? '#9CA3AF' : '#374151' }}>Sub Sub Department {subSubDepts.length > 0 && <span style={{ color: '#EF4444' }}>*</span>}</Typography>
                  <FormControl fullWidth error={!!errors.subSubDepartment} disabled={!formData.subDepartment || subSubDepts.length === 0}>
                    <Select value={formData.subSubDepartment} onChange={e => handleChange('subSubDepartment', e.target.value)} displayEmpty sx={{ borderRadius: 2, bgcolor: (!formData.subDepartment || subSubDepts.length === 0) ? '#F3F4F6' : '#fff' }}>
                      <MenuItem value="" disabled>{!formData.subDepartment ? 'Select Sub Department first' : subSubDepts.length === 0 ? 'No sub-sub departments' : 'Select Sub Sub Department'}</MenuItem>
                      {subSubDepts.map(d => <MenuItem key={d.id} value={d.id}>{d.label}</MenuItem>)}
                    </Select>
                    {errors.subSubDepartment && <Typography color="error" variant="caption" sx={{ mt: 0.5, ml: 1.5 }}>{errors.subSubDepartment}</Typography>}
                  </FormControl>
                </Grid>
              </Grid>
            )}

            {/* Step 4 */}
            {activeStep === 3 && (
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: '#374151' }}>Process / Product Development <span style={{ color: '#EF4444' }}>*</span></Typography>
                <FormControl component="fieldset" error={!!errors.classification} sx={{ width: '100%' }}>
                  <RadioGroup value={formData.classification} onChange={e => handleChange('classification', e.target.value)}>
                    <Grid container spacing={2}>
                      {CLASSIFICATIONS.map((cls) => (
                        <Grid item xs={12} sm={6} key={cls}>
                          <Paper elevation={0} sx={{ border: `1px solid ${formData.classification === cls ? '#0277BD' : '#E5E7EB'}`, borderRadius: 2, bgcolor: formData.classification === cls ? '#F0F9FF' : '#fff', transition: 'all 0.2s', '&:hover': { borderColor: '#0277BD' } }}>
                            <FormControlLabel value={cls} control={<Radio sx={{ color: '#0277BD', '&.Mui-checked': { color: '#0277BD' } }} />} label={<Typography sx={{ fontWeight: 600, color: '#1F2937' }}>{cls}</Typography>} sx={{ width: '100%', m: 0, p: 1.5 }} />
                          </Paper>
                        </Grid>
                      ))}
                    </Grid>
                  </RadioGroup>
                  {errors.classification && <Typography color="error" variant="caption" sx={{ mt: 1 }}>{errors.classification}</Typography>}
                </FormControl>
              </Box>
            )}

            {/* Step 5 */}
            {activeStep === 4 && (
              <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                  <Box sx={{ p: 3, bgcolor: '#F8FAFC', borderRadius: 3, border: '1px solid #E2E8F0' }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 2, color: '#0F172A' }}>Reporting Manager</Typography>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#475569' }}>Name <span style={{ color: '#EF4444' }}>*</span></Typography>
                    <TextField fullWidth placeholder="Manager's Name" value={formData.managerName} onChange={e => handleChange('managerName', e.target.value)} error={!!errors.managerName} helperText={errors.managerName} sx={{ mb: 3, bgcolor: '#fff', '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#475569' }}>Email <span style={{ color: '#EF4444' }}>*</span></Typography>
                    <TextField fullWidth placeholder="manager@cubetech.com" type="email" value={formData.managerEmail} onChange={e => handleChange('managerEmail', e.target.value)} error={!!errors.managerEmail} helperText={errors.managerEmail} sx={{ bgcolor: '#fff', '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box sx={{ p: 3, bgcolor: '#F8FAFC', borderRadius: 3, border: '1px solid #E2E8F0' }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 2, color: '#0F172A' }}>Head of Department (HOD)</Typography>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#475569' }}>Name <span style={{ color: '#EF4444' }}>*</span></Typography>
                    <TextField fullWidth placeholder="HOD's Name" value={formData.hodName} onChange={e => handleChange('hodName', e.target.value)} error={!!errors.hodName} helperText={errors.hodName} sx={{ mb: 3, bgcolor: '#fff', '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#475569' }}>Email <span style={{ color: '#EF4444' }}>*</span></Typography>
                    <TextField fullWidth placeholder="hod@cubetech.com" type="email" value={formData.hodEmail} onChange={e => handleChange('hodEmail', e.target.value)} error={!!errors.hodEmail} helperText={errors.hodEmail} sx={{ bgcolor: '#fff', '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                  </Box>
                </Grid>
              </Grid>
            )}

            {/* Step 6 */}
            {activeStep === 5 && (
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#374151' }}>Title <span style={{ color: '#EF4444' }}>*</span></Typography>
                  <TextField fullWidth placeholder="Enter a descriptive title for your idea/proposal" value={formData.title} onChange={e => handleChange('title', e.target.value)} error={!!errors.title} helperText={errors.title} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                </Grid>
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 1 }}>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#374151' }}>Abstract <span style={{ color: '#EF4444' }}>*</span></Typography>
                      <Typography variant="caption" sx={{ color: '#6B7280' }}>Please include: Introduction, Methodology, and Expected Benefits.</Typography>
                    </Box>
                    <Typography variant="caption" sx={{ fontWeight: 800, color: wordCount > 200 ? '#EF4444' : '#0277BD', bgcolor: wordCount > 200 ? '#FEE2E2' : '#E0F2FE', px: 1.5, py: 0.5, borderRadius: 5 }}>
                      {wordCount} / 200 words
                    </Typography>
                  </Box>
                  <TextField fullWidth multiline rows={8} placeholder="Write your abstract here..." value={formData.abstract} onChange={e => handleChange('abstract', e.target.value)} error={!!errors.abstract} helperText={errors.abstract} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                </Grid>
              </Grid>
            )}

            {/* Step 7 */}
            {activeStep === 6 && (
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: '#374151' }}>Supporting Documents (Optional)</Typography>
                <FileZone files={files} setFiles={setFiles} />
              </Box>
            )}

          </CardContent>

          {/* Footer Actions */}
          <Box sx={{ p: 3, bgcolor: '#F8FAFC', borderTop: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Button startIcon={<SaveIcon />} sx={{ color: '#64748B', fontWeight: 600 }} onClick={() => setSnack({ open: true, msg: 'Draft saved successfully.', type: 'success' })}>Save Draft</Button>
            <Box sx={{ display: 'flex', gap: 2 }}>
              {activeStep > 0 && <Button onClick={handleBack} sx={{ color: '#475569', fontWeight: 600 }}>Back</Button>}
              {activeStep < STEPS.length - 1 ? (
                <Button variant="contained" onClick={handleNext} sx={{ bgcolor: '#0277BD', px: 4, borderRadius: 2, fontWeight: 700, '&:hover': { bgcolor: '#01579B' } }}>Next</Button>
              ) : (
                <>
                  <Button variant="outlined" startIcon={<ViewIcon />} onClick={() => setPreviewOpen(true)} sx={{ borderColor: '#0277BD', color: '#0277BD', borderRadius: 2, fontWeight: 700 }}>Preview</Button>
                  <Button variant="contained" startIcon={<SendIcon />} onClick={handleSubmit} sx={{ bgcolor: '#10B981', px: 4, borderRadius: 2, fontWeight: 700, '&:hover': { bgcolor: '#059669' } }}>Submit</Button>
                </>
              )}
            </Box>
          </Box>
        </Card>
      </Box>

      {/* Preview Dialog */}
      <Dialog open={previewOpen} onClose={() => setPreviewOpen(false)} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: 3, bgcolor: '#F9FAFB' } }}>
        <DialogTitle sx={{ borderBottom: '1px solid #E5E7EB', bgcolor: '#fff' }}>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>Submission Preview</Typography>
        </DialogTitle>
        <DialogContent sx={{ p: 4 }}>
          <Grid container spacing={4}>
            <Grid item xs={12}><Typography variant="overline" sx={{ color: '#64748B', fontWeight: 800 }}>Submission Details</Typography><Typography variant="h5" sx={{ fontWeight: 800, mt: 1 }}>{formData.title || 'Untitled'}</Typography><Typography sx={{ color: '#0277BD', fontWeight: 700, mt: 0.5 }}>{formData.submissionType}</Typography></Grid>
            <Grid item xs={12}><Typography variant="overline" sx={{ color: '#64748B', fontWeight: 800 }}>Abstract</Typography><Typography variant="body1" sx={{ mt: 1, whiteSpace: 'pre-wrap' }}>{formData.abstract || 'No abstract provided.'}</Typography></Grid>
            <Grid item xs={12} sm={6}><Typography variant="overline" sx={{ color: '#64748B', fontWeight: 800 }}>Employee Info</Typography><Typography variant="body2" sx={{ fontWeight: 700, mt: 1 }}>{formData.name}</Typography><Typography variant="body2">{formData.employeeCode}</Typography></Grid>
            <Grid item xs={12} sm={6}><Typography variant="overline" sx={{ color: '#64748B', fontWeight: 800 }}>Organization</Typography><Typography variant="body2" sx={{ fontWeight: 700, mt: 1 }}>Dept: {DEPARTMENTS.find(d => d.id === formData.department)?.label || formData.department}</Typography><Typography variant="body2">Class: {formData.classification}</Typography></Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3, borderTop: '1px solid #E5E7EB', bgcolor: '#fff' }}>
          <Button onClick={() => setPreviewOpen(false)} sx={{ color: '#475569', fontWeight: 700 }}>Edit Details</Button>
          <Button variant="contained" onClick={handleSubmit} sx={{ bgcolor: '#10B981', fontWeight: 700, px: 4, borderRadius: 2 }}>Confirm & Submit</Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={snack.open} autoHideDuration={4000} onClose={() => setSnack(prev => ({ ...prev, open: false }))} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity={snack.type} variant="filled" sx={{ borderRadius: 2, fontWeight: 600 }}>{snack.msg}</Alert>
      </Snackbar>
    </Box>
  );
};

export default PublicForm;
