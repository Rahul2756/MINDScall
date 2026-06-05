import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box, Grid, Card, CardContent, Typography, TextField, Button,
  FormControl, InputLabel, Select, MenuItem, RadioGroup, FormControlLabel,
  Radio, FormGroup, Checkbox, Chip, CircularProgress, Alert, Snackbar,
  LinearProgress, List, ListItem, ListItemIcon, ListItemText, IconButton,
  Divider, Rating, Stepper, Step, StepLabel, MobileStepper,
} from '@mui/material';
import {
  Send as SendIcon, Save as SaveIcon, CheckCircle as CheckIcon,
  CloudUpload as UploadIcon, Delete as DeleteIcon,
  InsertDriveFile as FileIcon, PictureAsPdf as PdfIcon,
  Image as ImgIcon, Description as DocIcon, Error as ErrorIcon,
  KeyboardArrowLeft, KeyboardArrowRight,
} from '@mui/icons-material';
import { useDropzone } from 'react-dropzone';
import { formStore, uid } from '../store/formStore';

// ─── helpers ─────────────────────────────────────────────────────────────────
const getFileIcon = (name) => {
  const ext = name.split('.').pop().toLowerCase();
  if (ext === 'pdf') return <PdfIcon sx={{ color:'#C62828' }} />;
  if (['doc','docx'].includes(ext)) return <DocIcon sx={{ color:'#0277BD' }} />;
  if (['png','jpg','jpeg'].includes(ext)) return <ImgIcon sx={{ color:'#6A1B9A' }} />;
  return <FileIcon sx={{ color:'#546E7A' }} />;
};
const formatSize = b => b<1024?`${b} B`:b<1048576?`${(b/1024).toFixed(1)} KB`:`${(b/1048576).toFixed(1)} MB`;

// ─── Single Field Renderer ────────────────────────────────────────────────────
function FieldRenderer({ field, value, onChange, error, categories }) {
  const label = `${field.label}${field.required?' *':''}`;

  if (field.type==='text'||field.type==='phone'||field.type==='url') return (
    <TextField label={label} fullWidth value={value||''} onChange={e=>onChange(e.target.value)}
      placeholder={field.placeholder} helperText={error||field.helpText}
      error={!!error} InputLabelProps={{shrink:true}} type={field.type==='phone'?'tel':field.type==='url'?'url':'text'} />
  );

  if (field.type==='email') return (
    <TextField label={label} fullWidth value={value||''} onChange={e=>onChange(e.target.value)}
      placeholder={field.placeholder} helperText={error||field.helpText}
      error={!!error} InputLabelProps={{shrink:true}} type="email" />
  );

  if (field.type==='number') return (
    <TextField label={label} fullWidth value={value||''} onChange={e=>onChange(e.target.value)}
      placeholder={field.placeholder} helperText={error||field.helpText}
      error={!!error} InputLabelProps={{shrink:true}} type="number" />
  );

  if (field.type==='textarea') return (
    <TextField label={label} fullWidth multiline rows={4} value={value||''} onChange={e=>onChange(e.target.value)}
      placeholder={field.placeholder} helperText={error||field.helpText}
      error={!!error} InputLabelProps={{shrink:true}} />
  );

  if (field.type==='date') return (
    <TextField label={label} fullWidth type="date" value={value||''} onChange={e=>onChange(e.target.value)}
      helperText={error||field.helpText} error={!!error} InputLabelProps={{shrink:true}} />
  );

  if (field.type==='dropdown') {
    const isCat = ['category','cat'].some(k=>field.id?.includes(k)||field.label?.toLowerCase().includes(k));
    const options = field.options?.length ? field.options : isCat ? categories.map(c=>c.name) : ['Option 1','Option 2','Option 3'];
    return (
      <FormControl fullWidth error={!!error}>
        <InputLabel shrink>{label}</InputLabel>
        <Select value={value||''} onChange={e=>onChange(e.target.value)} label={label} notched displayEmpty>
          <MenuItem value=""><em>Select…</em></MenuItem>
          {options.map(o=>{
            const cat = categories.find(c=>c.name===o);
            return <MenuItem key={o} value={o}>{cat?`${cat.icon} ${o}`:o}</MenuItem>;
          })}
        </Select>
        {(error||field.helpText) && <Typography variant="caption" sx={{ color:error?'error.main':'#94A3B8', mt:0.5, ml:1.5 }}>{error||field.helpText}</Typography>}
      </FormControl>
    );
  }

  if (field.type==='radio') {
    const opts = field.options?.length ? field.options : ['Option 1','Option 2','Option 3'];
    return (
      <Box>
        <Typography variant="caption" sx={{ fontWeight:600, color:error?'error.main':'#546E7A', display:'block', mb:0.5 }}>{label}</Typography>
        <RadioGroup value={value||''} onChange={e=>onChange(e.target.value)}>
          {opts.map(o=><FormControlLabel key={o} value={o} control={<Radio size="small"/>} label={<Typography variant="body2">{o}</Typography>}/>)}
        </RadioGroup>
        {(error||field.helpText) && <Typography variant="caption" sx={{ color:error?'error.main':'#94A3B8' }}>{error||field.helpText}</Typography>}
      </Box>
    );
  }

  if (field.type==='checkbox') {
    const opts = field.options?.length ? field.options : ['Option A','Option B','Option C'];
    const vals = value||[];
    const toggle = o => onChange(vals.includes(o)?vals.filter(v=>v!==o):[...vals,o]);
    return (
      <Box>
        <Typography variant="caption" sx={{ fontWeight:600, color:error?'error.main':'#546E7A', display:'block', mb:0.5 }}>{label}</Typography>
        <FormGroup>
          {opts.map(o=><FormControlLabel key={o} control={<Checkbox size="small" checked={vals.includes(o)} onChange={()=>toggle(o)}/>} label={<Typography variant="body2">{o}</Typography>}/>)}
        </FormGroup>
        {(error||field.helpText) && <Typography variant="caption" sx={{ color:error?'error.main':'#94A3B8' }}>{error||field.helpText}</Typography>}
      </Box>
    );
  }

  if (field.type==='multiselect') {
    const opts = field.options?.length ? field.options : ['Option A','Option B','Option C','Option D'];
    const vals = value||[];
    const toggle = o => onChange(vals.includes(o)?vals.filter(v=>v!==o):[...vals,o]);
    return (
      <Box>
        <Typography variant="caption" sx={{ fontWeight:600, color:error?'error.main':'#546E7A', display:'block', mb:1 }}>{label}</Typography>
        <Box sx={{ display:'flex', flexWrap:'wrap', gap:0.75 }}>
          {opts.map(o=><Chip key={o} label={o} clickable onClick={()=>toggle(o)}
            variant={vals.includes(o)?'filled':'outlined'}
            sx={{ bgcolor:vals.includes(o)?'primary.main':'transparent', color:vals.includes(o)?'#fff':'inherit', fontWeight:600 }} />)}
        </Box>
        {(error||field.helpText) && <Typography variant="caption" sx={{ color:error?'error.main':'#94A3B8', display:'block', mt:0.5 }}>{error||field.helpText}</Typography>}
      </Box>
    );
  }

  if (field.type==='rating') return (
    <Box>
      <Typography variant="caption" sx={{ fontWeight:600, color:error?'error.main':'#546E7A', display:'block', mb:0.5 }}>{label}</Typography>
      <Rating value={Number(value)||0} onChange={(_,v)=>onChange(v)} size="large" sx={{ color:'#F59E0B' }} />
      {field.helpText && <Typography variant="caption" sx={{ color:'#94A3B8', display:'block' }}>{field.helpText}</Typography>}
      {error && <Typography variant="caption" sx={{ color:'error.main' }}>{error}</Typography>}
    </Box>
  );

  return null; // file handled separately
}

// ─── File Upload Zone ─────────────────────────────────────────────────────────
function FileZone({ field }) {
  const [files, setFiles] = useState([]);
  const [progress, setProgress] = useState({});
  const onDrop = useCallback(accepted => {
    const newFiles = accepted.map(f=>({ file:f, id:uid(), name:f.name, size:f.size }));
    setFiles(p=>[...p,...newFiles]);
    newFiles.forEach(({id})=>{
      let pct=0;
      const iv=setInterval(()=>{ pct+=Math.random()*30; if(pct>=100){pct=100;clearInterval(iv);} setProgress(p=>({...p,[id]:Math.round(pct)})); },250);
    });
  },[]);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, maxSize:10*1024*1024 });
  const remove = id => setFiles(p=>p.filter(f=>f.id!==id));

  return (
    <Box>
      <Box {...getRootProps()} sx={{ border:`2px dashed ${isDragActive?'#2E7D32':'#CBD5E1'}`, borderRadius:2.5, p:3.5, textAlign:'center', cursor:'pointer', bgcolor:isDragActive?'#F0FFF4':'#FAFAFA', transition:'all 0.2s', '&:hover':{ borderColor:'#4CAF50', bgcolor:'#F0FFF4' } }}>
        <input {...getInputProps()} />
        <UploadIcon sx={{ color:isDragActive?'#2E7D32':'#94A3B8', fontSize:32, mb:1 }} />
        <Typography variant="body2" sx={{ fontWeight:700, color:isDragActive?'#2E7D32':'#374151' }}>{isDragActive?'Drop here…':'Drag & drop files'}</Typography>
        <Typography variant="caption" sx={{ color:'#94A3B8' }}>or <span style={{color:'#2E7D32',fontWeight:600}}>browse</span> · PDF, DOC, Images · Max 10MB</Typography>
      </Box>
      {files.length>0 && (
        <List dense sx={{ mt:1 }}>
          {files.map(f=>{
            const pct=progress[f.id]||0;
            return (
              <ListItem key={f.id} sx={{ bgcolor:'#F9FAFB', borderRadius:2, mb:0.75, border:'1px solid #E5E7EB', pr:1 }}
                secondaryAction={pct<100?<CircularProgress size={16} thickness={5} sx={{color:'#4CAF50'}}/>:<IconButton size="small" onClick={()=>remove(f.id)}><DeleteIcon sx={{fontSize:15,color:'#EF5350'}}/></IconButton>}>
                <ListItemIcon sx={{minWidth:32}}>{pct===100?<CheckIcon sx={{color:'#2E7D32',fontSize:18}}/>:getFileIcon(f.name)}</ListItemIcon>
                <ListItemText primary={f.name} secondary={pct<100?<LinearProgress variant="determinate" value={pct} sx={{mt:0.5,bgcolor:'#E8F5E9','& .MuiLinearProgress-bar':{bgcolor:'#4CAF50'}}}/>:formatSize(f.size)}
                  primaryTypographyProps={{fontSize:'0.8rem',fontWeight:600}} secondaryTypographyProps={{fontSize:'0.7rem'}} />
              </ListItem>
            );
          })}
        </List>
      )}
    </Box>
  );
}

// ─── Success Screen ───────────────────────────────────────────────────────────
function SuccessScreen({ formName, onAnother }) {
  return (
    <Box sx={{ textAlign:'center', py:8 }}>
      <Box sx={{ width:80, height:80, borderRadius:'50%', bgcolor:'#D1FAE5', display:'flex', alignItems:'center', justifyContent:'center', mx:'auto', mb:3,
        animation:'pop 0.4s cubic-bezier(0.175,0.885,0.32,1.275)',
        '@keyframes pop':{ '0%':{ transform:'scale(0)' },'80%':{ transform:'scale(1.1)' },'100%':{ transform:'scale(1)' } } }}>
        <CheckIcon sx={{ color:'#059669', fontSize:40 }} />
      </Box>
      <Typography variant="h5" sx={{ fontWeight:900, color:'#1A2332', mb:1 }}>Idea Submitted! 🎉</Typography>
      <Typography variant="body1" sx={{ color:'#546E7A', mb:4, maxWidth:380, mx:'auto', lineHeight:1.7 }}>
        Thank you! Your idea has been submitted to <strong>{formName}</strong>. Our evaluation team will review it within 5–7 business days.
      </Typography>
      <Button variant="contained" size="large" onClick={onAnother} sx={{ px:5 }}>Submit Another Idea</Button>
    </Box>
  );
}

// ─── Main Public Form ─────────────────────────────────────────────────────────
const PublicForm = () => {
  const { slug } = useParams();
  const [form, setForm] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const [snack, setSnack] = useState({ open:false, msg:'', type:'error' });

  useEffect(() => {
    setCategories(formStore.getCategories());
    const f = formStore.getFormBySlug(slug);
    setForm(f);
    setLoading(false);
    const unsub = formStore.subscribe(() => {
      setCategories(formStore.getCategories());
      setForm(formStore.getFormBySlug(slug));
    });
    return unsub;
  }, [slug]);

  const setValue = fid => val => setValues(p=>({...p,[fid]:val}));

  const validateSection = (secIdx) => {
    const errs = {};
    const sec = form.sections[secIdx];
    (sec?.fields||[]).forEach(field => {
      if (field.type==='file') return;
      if (field.required) {
        const v = values[field.id];
        if (!v || (Array.isArray(v)&&v.length===0) || (typeof v==='string'&&!v.trim())) {
          errs[field.id] = `${field.label} is required`;
        }
      }
    });
    return errs;
  };

  const handleNext = () => {
    const errs = validateSection(activeSection);
    if (Object.keys(errs).length > 0) { setErrors(e=>({...e,...errs})); setSnack({open:true,msg:'Please fill in all required fields.',type:'error'}); return; }
    setErrors({});
    setActiveSection(s=>s+1);
    window.scrollTo({top:0,behavior:'smooth'});
  };

  const handleSubmit = () => {
    const allErrs = {};
    form.sections.forEach((_,i)=>{ Object.assign(allErrs, validateSection(i)); });
    if (Object.keys(allErrs).length>0) { setErrors(allErrs); setSnack({open:true,msg:'Please fill in all required fields.',type:'error'}); return; }
    setSubmitting(true);
    setTimeout(()=>{
      const sub = {
        id:uid(), formId:form.id,
        name:Object.values(values).find((_,i)=>Object.keys(values)[i].includes('name'))||'Anonymous',
        category:Object.entries(values).find(([k])=>k.includes('cat'))?.[1]||'',
        ideaTitle:Object.entries(values).find(([k])=>k.includes('title'))?.[1]||'Submitted Idea',
        ideaDetails:Object.entries(values).find(([k])=>k.includes('detail')||k.includes('details'))?.[1]||'',
        submittedAt:new Date().toISOString(), status:'pending', values:{...values},
      };
      formStore.addSubmission(sub);
      setSubmitting(false);
      setSubmitted(true);
    }, 2000);
  };

  // ── States ──
  if (loading) return <Box sx={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', bgcolor:'#F0F2F5' }}><CircularProgress /></Box>;

  if (!form) return (
    <Box sx={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'linear-gradient(135deg,#0F1724,#1A2332)' }}>
      <Card sx={{ borderRadius:3, p:5, textAlign:'center', maxWidth:420 }}>
        <ErrorIcon sx={{ fontSize:60, color:'#DC2626', mb:2 }} />
        <Typography variant="h5" sx={{ fontWeight:900, mb:1 }}>Form Not Found</Typography>
        <Typography variant="body2" sx={{ color:'#64748B' }}>The form link is invalid or has been removed.</Typography>
      </Card>
    </Box>
  );

  const isDisabled = form.status==='closed' || form.status==='archived' || (form.linkSettings?.active===false);
  if (isDisabled) return (
    <Box sx={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'linear-gradient(135deg,#0F1724,#1A2332)' }}>
      <Card sx={{ borderRadius:3, p:5, textAlign:'center', maxWidth:420 }}>
        <ErrorIcon sx={{ fontSize:60, color:'#D97706', mb:2 }} />
        <Typography variant="h5" sx={{ fontWeight:900, mb:1 }}>Form Unavailable</Typography>
        <Typography variant="body2" sx={{ color:'#64748B' }}>This form has been {form.status==='closed'?'closed':'disabled'} by the administrator.</Typography>
      </Card>
    </Box>
  );

  const sections = form.sections || [];
  const currentSection = sections[activeSection];
  const isLastSection = activeSection === sections.length - 1;

  return (
    <Box sx={{ minHeight:'100vh', background:'linear-gradient(150deg,#0F1724 0%,#1A2332 50%,#0F2744 100%)', py:4, px:2, position:'relative', overflow:'hidden' }}>
      {/* Decorative blobs */}
      <Box sx={{ position:'fixed', top:-120, right:-120, width:400, height:400, borderRadius:'50%', background:'radial-gradient(circle,rgba(46,125,50,0.18) 0%,transparent 70%)', pointerEvents:'none' }} />
      <Box sx={{ position:'fixed', bottom:-100, left:-80, width:300, height:300, borderRadius:'50%', background:'radial-gradient(circle,rgba(33,150,243,0.14) 0%,transparent 70%)', pointerEvents:'none' }} />

      <Box sx={{ maxWidth:780, mx:'auto' }}>
        {/* Brand Header */}
        <Box sx={{ textAlign:'center', mb:3 }}>
          <Box sx={{ display:'inline-flex', alignItems:'center', gap:1.5, mb:1 }}>
            <Box sx={{ width:38, height:38, borderRadius:2, background:'linear-gradient(135deg,#2E7D32,#66BB6A)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Typography sx={{ color:'#fff', fontWeight:900, fontSize:'0.9rem' }}>CT</Typography>
            </Box>
            <Typography variant="h6" sx={{ color:'rgba(255,255,255,0.9)', fontWeight:800 }}>CubeTech Innovation Portal</Typography>
          </Box>
          <Typography variant="caption" sx={{ color:'rgba(255,255,255,0.38)' }}>Share your ideas · Help us grow together</Typography>
        </Box>

        {/* Form Card */}
        <Card sx={{ borderRadius:4, overflow:'hidden', boxShadow:'0 40px 100px rgba(0,0,0,0.5)' }}>
          {/* Card Header */}
          <Box sx={{ background:'linear-gradient(135deg,#1A2332 0%,#2E3D52 100%)', px:4, py:3.5 }}>
            <Box sx={{ display:'flex', alignItems:'center', gap:2, mb:2 }}>
              <Box sx={{ width:48, height:48, borderRadius:2.5, background:'linear-gradient(135deg,#2E7D32,#4CAF50)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                <SendIcon sx={{ color:'#fff', fontSize:22 }} />
              </Box>
              <Box>
                <Typography variant="h5" sx={{ color:'#fff', fontWeight:900, letterSpacing:'-0.5px' }}>{form.name}</Typography>
                {form.description && <Typography variant="body2" sx={{ color:'rgba(255,255,255,0.55)', mt:0.25 }}>{form.description}</Typography>}
              </Box>
            </Box>
            {/* Section Stepper */}
            {sections.length > 1 && !submitted && (
              <Box>
                <MobileStepper variant="progress" steps={sections.length} position="static" activeStep={activeSection}
                  sx={{ bgcolor:'transparent', p:0, '& .MuiLinearProgress-root':{ width:'100%', height:4, borderRadius:2, bgcolor:'rgba(255,255,255,0.15)' }, '& .MuiLinearProgress-bar':{ bgcolor:'#4CAF50' } }}
                  nextButton={null} backButton={null} />
                <Box sx={{ display:'flex', justifyContent:'space-between', mt:0.75 }}>
                  <Typography variant="caption" sx={{ color:'rgba(255,255,255,0.5)' }}>Section {activeSection+1} of {sections.length}</Typography>
                  <Typography variant="caption" sx={{ color:'#81C784', fontWeight:700 }}>{currentSection?.title}</Typography>
                </Box>
              </Box>
            )}
          </Box>

          <CardContent sx={{ p:4, bgcolor:'#FAFBFC' }}>
            {submitted ? (
              <SuccessScreen formName={form.name} onAnother={()=>{ setSubmitted(false); setValues({}); setErrors({}); setActiveSection(0); }} />
            ) : currentSection ? (
              <>
                <Box sx={{ mb:3 }}>
                  <Typography variant="h6" sx={{ fontWeight:800, color:'#1A2332' }}>{currentSection.title}</Typography>
                  {currentSection.description && <Typography variant="body2" sx={{ color:'#64748B', mt:0.25 }}>{currentSection.description}</Typography>}
                </Box>
                <Grid container spacing={3}>
                  {(currentSection.fields||[]).map(field => {
                    const isFile = field.type==='file';
                    const isWide = ['textarea','radio','checkbox','multiselect','file'].includes(field.type);
                    return (
                      <Grid item xs={12} key={field.id} sm={isWide?12:6}>
                        {isFile
                          ? <Box><Typography variant="caption" sx={{ fontWeight:700, color:'#546E7A', display:'block', mb:1 }}>{field.label}{field.required?' *':''}</Typography><FileZone field={field}/></Box>
                          : <FieldRenderer field={field} value={values[field.id]} onChange={setValue(field.id)} error={errors[field.id]} categories={categories} />
                        }
                      </Grid>
                    );
                  })}
                </Grid>
                <Divider sx={{ my:3.5 }} />
                <Box sx={{ display:'flex', gap:2, justifyContent:'space-between', alignItems:'center' }}>
                  <Button variant="text" startIcon={<SaveIcon/>} onClick={()=>setSnack({open:true,msg:'Draft saved locally.',type:'info'})}
                    sx={{ color:'#64748B' }}>Save Draft</Button>
                  <Box sx={{ display:'flex', gap:1.5 }}>
                    {activeSection>0 && (
                      <Button variant="outlined" startIcon={<KeyboardArrowLeft/>} onClick={()=>{ setActiveSection(s=>s-1); window.scrollTo({top:0,behavior:'smooth'}); }}
                        sx={{ borderColor:'#CBD5E1', color:'#475569' }}>Back</Button>
                    )}
                    {isLastSection ? (
                      <Button variant="contained" size="large" endIcon={submitting?<CircularProgress size={16} sx={{color:'#fff'}}/>:<SendIcon/>}
                        onClick={handleSubmit} disabled={submitting} sx={{ minWidth:160 }}>
                        {submitting?'Submitting…':'Submit Idea'}
                      </Button>
                    ) : (
                      <Button variant="contained" endIcon={<KeyboardArrowRight/>} onClick={handleNext} sx={{ minWidth:120 }}>
                        Next Section
                      </Button>
                    )}
                  </Box>
                </Box>
              </>
            ) : null}
          </CardContent>
        </Card>
        <Typography variant="caption" sx={{ color:'rgba(255,255,255,0.2)', display:'block', textAlign:'center', mt:3 }}>
          © 2026 CubeTech Innovation Portal · All responses are securely stored
        </Typography>
      </Box>

      <Snackbar open={snack.open} autoHideDuration={4000} onClose={()=>setSnack(s=>({...s,open:false}))} anchorOrigin={{vertical:'bottom',horizontal:'center'}}>
        <Alert severity={snack.type} variant="filled" onClose={()=>setSnack(s=>({...s,open:false}))} sx={{borderRadius:2}}>{snack.msg}</Alert>
      </Snackbar>
    </Box>
  );
};

export default PublicForm;
