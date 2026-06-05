// ─────────────────────────────────────────────────────────────
//  CubeTech Innovation Portal — Form Store (Mock State)
// ─────────────────────────────────────────────────────────────
export const uid = () => `id-${Date.now()}-${Math.random().toString(36).substr(2,6)}`;
export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');

// ── Categories ────────────────────────────────────────────────
const DEFAULT_CATEGORIES = [
  { id:'cat-1', name:'Innovation',          color:'#7C3AED', icon:'💡', enabled:true },
  { id:'cat-2', name:'Process Improvement', color:'#2563EB', icon:'⚙️', enabled:true },
  { id:'cat-3', name:'Cost Saving',         color:'#059669', icon:'💰', enabled:true },
  { id:'cat-4', name:'Automation',          color:'#D97706', icon:'🤖', enabled:true },
  { id:'cat-5', name:'Safety',              color:'#DC2626', icon:'🛡️', enabled:true },
  { id:'cat-6', name:'Quality Improvement', color:'#0891B2', icon:'✅', enabled:true },
];

// ── Field Type Registry ───────────────────────────────────────
export const FIELD_TYPES = [
  { value:'text',        label:'Single Line Text',  icon:'Abc',       group:'Basic' },
  { value:'textarea',    label:'Multi Line Text',   icon:'Notes',     group:'Basic' },
  { value:'number',      label:'Number',            icon:'Numbers',   group:'Basic' },
  { value:'email',       label:'Email',             icon:'Email',     group:'Basic' },
  { value:'phone',       label:'Phone Number',      icon:'Phone',     group:'Basic' },
  { value:'url',         label:'URL',               icon:'Link',      group:'Basic' },
  { value:'date',        label:'Date Picker',       icon:'Today',     group:'Advanced' },
  { value:'dropdown',    label:'Dropdown',          icon:'ArrowDropDownCircle', group:'Choice' },
  { value:'radio',       label:'Radio Button',      icon:'RadioButtonChecked', group:'Choice' },
  { value:'checkbox',    label:'Checkbox',          icon:'CheckBox',  group:'Choice' },
  { value:'multiselect', label:'Multi Select',      icon:'Checklist', group:'Choice' },
  { value:'rating',      label:'Rating',            icon:'Star',      group:'Advanced' },
  { value:'file',        label:'File Upload',       icon:'AttachFile',group:'Advanced' },
];

export const FIELD_TYPE_COLORS = {
  text:'#7C3AED', textarea:'#2563EB', number:'#059669', email:'#D97706',
  phone:'#DC2626', url:'#0891B2', date:'#DB2777', dropdown:'#9333EA',
  radio:'#2563EB', checkbox:'#059669', multiselect:'#D97706', rating:'#F59E0B', file:'#64748B',
};

// ── Default Form Sections ─────────────────────────────────────
const makeDefaultSections = () => ([
  {
    id:'sec-1', title:'Basic Details', description:'Submitter information',
    fields:[
      { id:'f-name',  label:'Full Name',  type:'text',     required:true,  placeholder:'Your full name',   helpText:'',  defaultValue:'', validationRule:'', isDefault:true },
      { id:'f-email', label:'Email',      type:'email',    required:false, placeholder:'your@email.com',   helpText:'',  defaultValue:'', validationRule:'', isDefault:true },
      { id:'f-cat',   label:'Category',   type:'dropdown', required:true,  placeholder:'',                 helpText:'Select the category that best fits', defaultValue:'', validationRule:'', isDefault:true, options:[] },
    ],
  },
  {
    id:'sec-2', title:'Idea Information', description:'Describe your idea',
    fields:[
      { id:'f-title',   label:'Idea Title',           type:'text',     required:true,  placeholder:'Brief title of your idea',     helpText:'Keep it concise — max 100 chars', defaultValue:'', validationRule:'max:100', isDefault:true },
      { id:'f-details', label:'Idea Details',         type:'textarea', required:true,  placeholder:'Describe your idea in detail...', helpText:'Problem statement, solution, expected impact', defaultValue:'', validationRule:'', isDefault:true },
      { id:'f-collab',  label:'Collaborators',        type:'text',     required:false, placeholder:'e.g. John, Jane (comma-separated)', helpText:'',defaultValue:'',validationRule:'',isDefault:true },
      { id:'f-impact',  label:'Expected Impact',      type:'textarea', required:false, placeholder:'Quantify the expected benefits...', helpText:'', defaultValue:'', validationRule:'',isDefault:true },
    ],
  },
  {
    id:'sec-3', title:'Supporting Documents', description:'Attach any supporting files',
    fields:[
      { id:'f-file',    label:'Attachments',           type:'file',     required:false, placeholder:'', helpText:'PDF, DOC, Images up to 10MB', defaultValue:'', validationRule:'', isDefault:true },
      { id:'f-comments',label:'Additional Comments',   type:'textarea', required:false, placeholder:'Any additional context...', helpText:'', defaultValue:'', validationRule:'', isDefault:true },
    ],
  },
]);

// ── Templates ─────────────────────────────────────────────────
const TEMPLATES = [
  {
    id:'tpl-1', name:'Idea Submission',        category:'Innovation',          icon:'💡', description:'Standard idea submission form with category, title, and details',
    sections: makeDefaultSections(),
  },
  {
    id:'tpl-2', name:'Employee Feedback',      category:'Quality Improvement', icon:'📋', description:'Collect structured employee feedback',
    sections:[
      { id:'sec-a', title:'Employee Info', description:'', fields:[
        { id:uid(), label:'Name', type:'text', required:true, placeholder:'Your name', helpText:'', defaultValue:'', validationRule:'', isDefault:false },
        { id:uid(), label:'Department', type:'dropdown', required:true, placeholder:'', helpText:'', defaultValue:'', validationRule:'', isDefault:false, options:['Engineering','HR','Finance','Operations','Marketing'] },
      ]},
      { id:'sec-b', title:'Feedback', description:'', fields:[
        { id:uid(), label:'Overall Rating', type:'rating', required:true, placeholder:'', helpText:'Rate your overall experience', defaultValue:'', validationRule:'', isDefault:false },
        { id:uid(), label:'What went well?', type:'textarea', required:true, placeholder:'Describe positive aspects...', helpText:'', defaultValue:'', validationRule:'', isDefault:false },
        { id:uid(), label:'What can be improved?', type:'textarea', required:false, placeholder:'Suggest improvements...', helpText:'', defaultValue:'', validationRule:'', isDefault:false },
      ]},
    ],
  },
  {
    id:'tpl-3', name:'Process Improvement',    category:'Process Improvement', icon:'⚙️', description:'Submit process improvement proposals',
    sections:[
      { id:'sec-c', title:'Submitter', description:'', fields:[
        { id:uid(), label:'Name', type:'text', required:true, placeholder:'', helpText:'', defaultValue:'', validationRule:'', isDefault:false },
        { id:uid(), label:'Department', type:'text', required:true, placeholder:'', helpText:'', defaultValue:'', validationRule:'', isDefault:false },
      ]},
      { id:'sec-d', title:'Process Details', description:'', fields:[
        { id:uid(), label:'Process Name', type:'text', required:true, placeholder:'Current process name', helpText:'', defaultValue:'', validationRule:'', isDefault:false },
        { id:uid(), label:'Problem Statement', type:'textarea', required:true, placeholder:'Describe the current problem...', helpText:'', defaultValue:'', validationRule:'', isDefault:false },
        { id:uid(), label:'Proposed Solution', type:'textarea', required:true, placeholder:'Your proposed improvement...', helpText:'', defaultValue:'', validationRule:'', isDefault:false },
        { id:uid(), label:'Estimated Savings', type:'number', required:false, placeholder:'₹ per year', helpText:'', defaultValue:'', validationRule:'', isDefault:false },
      ]},
    ],
  },
  {
    id:'tpl-4', name:'Innovation Proposal',    category:'Innovation',          icon:'🚀', description:'Detailed innovation proposal with impact metrics',
    sections: makeDefaultSections(),
  },
  {
    id:'tpl-5', name:'Safety Incident Report', category:'Safety',              icon:'🛡️', description:'Report safety incidents or near-miss events',
    sections:[
      { id:'sec-e', title:'Reporter', description:'', fields:[
        { id:uid(), label:'Reporter Name', type:'text', required:true, placeholder:'', helpText:'', defaultValue:'', validationRule:'', isDefault:false },
        { id:uid(), label:'Date of Incident', type:'date', required:true, placeholder:'', helpText:'', defaultValue:'', validationRule:'', isDefault:false },
        { id:uid(), label:'Location', type:'text', required:true, placeholder:'Building/Floor/Area', helpText:'', defaultValue:'', validationRule:'', isDefault:false },
      ]},
      { id:'sec-f', title:'Incident Details', description:'', fields:[
        { id:uid(), label:'Incident Type', type:'dropdown', required:true, placeholder:'', helpText:'', defaultValue:'', validationRule:'', isDefault:false, options:['Near Miss','Minor Injury','Major Injury','Property Damage','Environmental'] },
        { id:uid(), label:'Description', type:'textarea', required:true, placeholder:'Describe what happened...', helpText:'', defaultValue:'', validationRule:'', isDefault:false },
        { id:uid(), label:'Severity', type:'radio', required:true, placeholder:'', helpText:'', defaultValue:'', validationRule:'', isDefault:false, options:['Low','Medium','High','Critical'] },
      ]},
    ],
  },
];

// ── Demo Submissions ──────────────────────────────────────────
const DEMO_SUBMISSIONS = [
  { id:'sub-1', formId:'form-001', name:'Rahul Sharma',   category:'Innovation',          ideaTitle:'Smart Energy Dashboard',     submittedAt:'2026-04-10T09:00:00Z', status:'approved',  values:{ 'f-name':'Rahul Sharma', 'f-cat':'Innovation', 'f-title':'Smart Energy Dashboard', 'f-details':'Real-time energy monitoring across all floors.' } },
  { id:'sub-2', formId:'form-001', name:'Meera Iyer',     category:'Automation',          ideaTitle:'Email Auto-Classifier',       submittedAt:'2026-04-15T11:30:00Z', status:'pending',   values:{ 'f-name':'Meera Iyer', 'f-cat':'Automation', 'f-title':'Email Auto-Classifier', 'f-details':'NLP-based email routing system.' } },
  { id:'sub-3', formId:'form-001', name:'Arjun Patel',    category:'Cost Saving',         ideaTitle:'Vendor Consolidation Plan',   submittedAt:'2026-04-20T14:00:00Z', status:'rejected',  values:{ 'f-name':'Arjun Patel', 'f-cat':'Cost Saving', 'f-title':'Vendor Consolidation Plan', 'f-details':'Reduce vendor count by 30%.' } },
  { id:'sub-4', formId:'form-001', name:'Priya Nair',     category:'Innovation',          ideaTitle:'AI-Powered Scheduling',       submittedAt:'2026-05-01T08:30:00Z', status:'approved',  values:{ 'f-name':'Priya Nair', 'f-cat':'Innovation', 'f-title':'AI-Powered Scheduling', 'f-details':'Automated meeting scheduling using ML.' } },
  { id:'sub-5', formId:'form-001', name:'Karan Mehta',    category:'Process Improvement', ideaTitle:'Lean Kanban Boards',          submittedAt:'2026-05-05T10:00:00Z', status:'pending',   values:{ 'f-name':'Karan Mehta', 'f-cat':'Process Improvement', 'f-title':'Lean Kanban Boards', 'f-details':'Visual task management for all teams.' } },
  { id:'sub-6', formId:'form-001', name:'Sneha Reddy',    category:'Quality Improvement', ideaTitle:'Six Sigma Certification',     submittedAt:'2026-05-10T09:00:00Z', status:'pending',   values:{ 'f-name':'Sneha Reddy', 'f-cat':'Quality Improvement', 'f-title':'Six Sigma Program', 'f-details':'Company-wide Six Sigma training.' } },
  { id:'sub-7', formId:'form-001', name:'Vikram Singh',   category:'Safety',              ideaTitle:'Smart PPE Tracking',          submittedAt:'2026-05-14T16:00:00Z', status:'approved',  values:{ 'f-name':'Vikram Singh', 'f-cat':'Safety', 'f-title':'Smart PPE Tracking', 'f-details':'RFID-based PPE compliance monitoring.' } },
  { id:'sub-8', formId:'form-002', name:'Ananya Sharma',  category:'Automation',          ideaTitle:'RPA for Data Entry',          submittedAt:'2026-05-18T11:00:00Z', status:'pending',   values:{ 'f-name':'Ananya Sharma', 'f-cat':'Automation', 'f-title':'RPA for Data Entry', 'f-details':'Robotic Process Automation for manual data entry.' } },
  { id:'sub-9', formId:'form-002', name:'Ravi Kumar',     category:'Cost Saving',         ideaTitle:'Cloud Migration Strategy',    submittedAt:'2026-05-20T09:30:00Z', status:'approved',  values:{ 'f-name':'Ravi Kumar', 'f-cat':'Cost Saving', 'f-title':'Cloud Migration', 'f-details':'Migrate legacy systems to cloud, saving 40% costs.' } },
  { id:'sub-10',formId:'form-002', name:'Divya Menon',    category:'Innovation',          ideaTitle:'AR Training Modules',         submittedAt:'2026-05-25T14:00:00Z', status:'pending',   values:{ 'f-name':'Divya Menon', 'f-cat':'Innovation', 'f-title':'AR Training Modules', 'f-details':'Augmented reality for employee onboarding.' } },
];

const DEMO_VERSIONS = [
  { version:1, formId:'form-001', savedAt:'2026-04-01T08:00:00Z', note:'Initial draft', sections: makeDefaultSections() },
  { version:2, formId:'form-001', savedAt:'2026-04-05T10:00:00Z', note:'Added Impact field', sections: makeDefaultSections() },
];

const DEMO_FORMS = [
  {
    id:'form-001', name:'Innovation Ideas 2026',          category:'Innovation',          slug:'innovation-001',
    status:'published', createdBy:'Admin User', createdAt:'2026-04-01T08:00:00Z', updatedAt:'2026-05-01T10:00:00Z',
    sections: makeDefaultSections(), currentVersion:2, description:'Submit your innovation ideas for Q2 2026',
    linkSettings:{ active:true, expiryDate:'2026-12-31', maxResponses:500, onePerUser:false },
    responses:7,
  },
  {
    id:'form-002', name:'Process Improvement Proposals',  category:'Process Improvement', slug:'process-improvement-002',
    status:'published', createdBy:'Admin User', createdAt:'2026-04-10T09:00:00Z', updatedAt:'2026-05-15T11:00:00Z',
    sections:[
      { id:'sec-A', title:'Submitter Info', description:'', fields:[
        { id:'pf-1', label:'Full Name', type:'text', required:true, placeholder:'', helpText:'', defaultValue:'', validationRule:'', isDefault:true },
        { id:'pf-2', label:'Department', type:'dropdown', required:true, placeholder:'', helpText:'', defaultValue:'', validationRule:'', isDefault:true, options:['Engineering','HR','Finance','Operations'] },
      ]},
      { id:'sec-B', title:'Proposal Details', description:'', fields:[
        { id:'pf-3', label:'Process Name', type:'text', required:true, placeholder:'Current process being improved', helpText:'', defaultValue:'', validationRule:'', isDefault:true },
        { id:'pf-4', label:'Problem', type:'textarea', required:true, placeholder:'Describe the problem...', helpText:'', defaultValue:'', validationRule:'', isDefault:true },
        { id:'pf-5', label:'Solution', type:'textarea', required:true, placeholder:'Proposed solution...', helpText:'', defaultValue:'', validationRule:'', isDefault:true },
        { id:'pf-6', label:'Cost Saving (₹)', type:'number', required:false, placeholder:'0', helpText:'Estimated annual savings', defaultValue:'', validationRule:'', isDefault:true },
      ]},
    ],
    currentVersion:1, description:'Submit proposals to improve existing workflows',
    linkSettings:{ active:true, expiryDate:'2026-09-30', maxResponses:200, onePerUser:false },
    responses:3,
  },
  {
    id:'form-003', name:'Cost Saving Initiative Q3',      category:'Cost Saving',         slug:'cost-saving-003',
    status:'draft', createdBy:'Admin User', createdAt:'2026-05-20T08:00:00Z', updatedAt:'2026-05-20T08:00:00Z',
    sections: makeDefaultSections(), currentVersion:1, description:'',
    linkSettings:{ active:false, expiryDate:'', maxResponses:100, onePerUser:false },
    responses:0,
  },
  {
    id:'form-004', name:'Employee Safety Feedback',       category:'Safety',              slug:'safety-004',
    status:'archived', createdBy:'Admin User', createdAt:'2026-01-15T08:00:00Z', updatedAt:'2026-03-01T12:00:00Z',
    sections: makeDefaultSections(), currentVersion:1, description:'',
    linkSettings:{ active:false, expiryDate:'2026-03-31', maxResponses:300, onePerUser:false },
    responses:0,
  },
];

// ── Monthly trend data (mock) ─────────────────────────────────
export const MONTHLY_TRENDS = [
  { month:'Jan', responses:12, forms:2 },
  { month:'Feb', responses:19, forms:3 },
  { month:'Mar', responses:28, forms:4 },
  { month:'Apr', responses:35, forms:5 },
  { month:'May', responses:42, forms:6 },
  { month:'Jun', responses:31, forms:4 },
];

export const CATEGORY_STATS = [
  { name:'Innovation',          value:38, color:'#7C3AED' },
  { name:'Process Improvement', value:22, color:'#2563EB' },
  { name:'Cost Saving',         value:18, color:'#059669' },
  { name:'Automation',          value:14, color:'#D97706' },
  { name:'Safety',              value:8,  color:'#DC2626' },
];

// ── State ─────────────────────────────────────────────────────
let _categories  = DEFAULT_CATEGORIES.map(c=>({...c}));
let _forms       = DEMO_FORMS.map(f=>({...f}));
let _submissions = [...DEMO_SUBMISSIONS];
let _versions    = [...DEMO_VERSIONS];
let _templates   = TEMPLATES.map(t=>({...t}));
const _listeners = new Set();

const notify = () => _listeners.forEach(fn => fn());

// ── Store API ─────────────────────────────────────────────────
export const formStore = {
  subscribe(fn){ _listeners.add(fn); return ()=>_listeners.delete(fn); },

  // — Categories —
  getCategories(){ return _categories; },
  addCategory(c){ _categories=[..._categories,c]; notify(); },
  updateCategory(id,d){ _categories=_categories.map(c=>c.id===id?{...c,...d}:c); notify(); },
  deleteCategory(id){ _categories=_categories.filter(c=>c.id!==id); notify(); },
  toggleCategory(id){ _categories=_categories.map(c=>c.id===id?{...c,enabled:!c.enabled}:c); notify(); },

  // — Forms —
  getForms(){ return _forms; },
  getFormBySlug(slug){ return _forms.find(f=>f.slug===slug)||null; },
  getFormById(id){ return _forms.find(f=>f.id===id)||null; },
  addForm(f){ _forms=[f,..._forms]; notify(); },
  updateForm(id,d){
    _forms=_forms.map(f=>{
      if(f.id!==id) return f;
      const updated={...f,...d,updatedAt:new Date().toISOString()};
      // version bump when sections change
      if(d.sections){
        const newVer=(f.currentVersion||1)+1;
        _versions=[{version:newVer,formId:id,savedAt:new Date().toISOString(),note:'Updated',sections:d.sections},..._versions];
        updated.currentVersion=newVer;
      }
      return updated;
    });
    notify();
  },
  deleteForm(id){ _forms=_forms.filter(f=>f.id!==id); _submissions=_submissions.filter(s=>s.formId!==id); notify(); },
  duplicateForm(id){
    const orig=_forms.find(f=>f.id===id); if(!orig) return null;
    const newId=`form-${Date.now()}`;
    const copy={...orig,id:newId,name:`${orig.name} (Copy)`,slug:`${orig.slug}-copy-${Date.now().toString(36)}`,status:'draft',createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),responses:0,currentVersion:1};
    _forms=[copy,..._forms]; notify(); return copy;
  },
  setStatus(id,status){ _forms=_forms.map(f=>f.id===id?{...f,status,updatedAt:new Date().toISOString()}:f); notify(); },
  updateLinkSettings(id,settings){ _forms=_forms.map(f=>f.id===id?{...f,linkSettings:{...f.linkSettings,...settings}}:f); notify(); },
  regenerateSlug(id){
    const f=_forms.find(f=>f.id===id); if(!f) return;
    const newSlug=`${slugify(f.name)}-${Date.now().toString(36)}`;
    _forms=_forms.map(fm=>fm.id===id?{...fm,slug:newSlug}:fm); notify();
  },

  // — Submissions —
  getAllSubmissions(){ return _submissions; },
  getSubmissions(formId){ return _submissions.filter(s=>s.formId===formId); },
  addSubmission(sub){
    _submissions=[sub,..._submissions];
    _forms=_forms.map(f=>f.id===sub.formId?{...f,responses:(f.responses||0)+1}:f);
    notify();
  },
  updateSubmissionStatus(id,status){ _submissions=_submissions.map(s=>s.id===id?{...s,status}:s); notify(); },
  deleteSubmission(id){ _submissions=_submissions.filter(s=>s.id!==id); notify(); },

  // — Versions —
  getVersions(formId){ return _versions.filter(v=>v.formId===formId).sort((a,b)=>b.version-a.version); },
  restoreVersion(formId,version){
    const v=_versions.find(vv=>vv.formId===formId&&vv.version===version);
    if(!v) return;
    _forms=_forms.map(f=>f.id===formId?{...f,sections:v.sections,updatedAt:new Date().toISOString()}:f);
    notify();
  },

  // — Templates —
  getTemplates(){ return _templates; },
  saveAsTemplate(form){
    const tpl={id:uid(),name:form.name,category:form.category,icon:'📋',description:`Template from ${form.name}`,sections:form.sections};
    _templates=[tpl,..._templates]; notify();
  },
  deleteTemplate(id){ _templates=_templates.filter(t=>t.id!==id); notify(); },

  TEMPLATES,
  FIELD_TYPES,
  FIELD_TYPE_COLORS,
};
