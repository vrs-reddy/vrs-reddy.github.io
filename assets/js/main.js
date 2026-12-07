
const cases=[
['agent','Solventum · Enterprise AI','Agentic AP mailbox automation','50% less manual review effort','Automate routine vendor inquiries while retaining human review for financial exceptions.',['Email / attachments','Hybrid retrieval','Agent validation','Draft / review'],['LangGraph','Azure AI Search','FastAPI','Fabric','Graph API'],'Combined email context, SOP evidence and structured payment data. Used intent routing, entity extraction, evidence validation and escalation for ambiguous or low-confidence cases. Scope: approximately 100,000 monthly inquiries.'],
['agent','Solventum · Multimodal RAG','Procure-to-pay self-service assistant','80% routine query resolution','Ground employee procurement guidance in approved enterprise knowledge.',['SharePoint','Multimodal extraction','Hybrid search','Teams'],['Azure OpenAI','Document Intelligence','Azure Speech','Teams','SSO'],'Structure-aware chunking, keyword and vector retrieval, semantic ranking, citations and access-aware filtering. Separate knowledge boundaries from AP transactional data.'],
['ml','Solventum · Applied ML','Payment risk & anomaly detection','25% reported leakage reduction','Prioritize unusual transactions and potential duplicate payments for finance review.',['Transactions','Feature engineering','Risk scoring','Analyst review'],['Random Forest','Anomaly detection','Python'],'Combined supervised risk prediction, anomaly scores and duplicate matching rules. High-risk transactions were prioritized for authorized human investigation, not automatically blocked.'],
['ml','Nielsen · Large-scale ML','Behavioral similarity matching','75% lower latency · 90%+ precision','Identify matching households using scalable candidate retrieval and statistical similarity scoring.',['Behavioral data','ANN retrieval','Scoring','Verification'],['ANNOY','PySpark','Databricks','AWS'],'Approximate nearest-neighbor retrieval reduced the candidate search space. Custom statistical scoring and temporal verification improved matching reliability at scale.'],
['agent ml','Nielsen · GenAI + ML','Anomaly detection & intelligent RCA','Automated incident investigation','Detect unusual data patterns and connect them with historical incident evidence.',['Metrics','Isolation Forest','RAG / RCA','Report'],['Gemini','Isolation Forest','Spark','RAG'],'Integrated anomaly detection with historical root cause retrieval and external validation to distinguish plausible real-world changes from measurement artifacts.'],
['ml','Publicis Sapient · Predictive AI','Customer retention ecosystem','10% lower churn · 7% higher cross-sell','Combine churn prediction, sentiment understanding and personalized recommendations.',['Customer data','Churn / NLP','Recommender','MLOps'],['XGBoost','BERT','SageMaker','CI/CD'],'Integrated predictive classification, sentiment analysis and hybrid recommendations. Separate model pipelines supported different inference and retraining requirements.'],
['analytics','The Smart Cube · Decision Science','Marketing Mix & Pricing Pptimization','5% marketing ROI improvement','Quantify marketing effectiveness and optimize allocation across products and markets.',['Market data','Regression','Elasticity','Optimization'],['OLS','Statistics','Forecasting','Nonlinear optimization'],'Developed media ROI and price elasticity models, scenario planning and budget optimization for CPG, retail and pharma use cases.']];
const el=document.querySelector('#cases');cases.forEach(([cat,org,title,metric,desc,steps,tags,detail])=>{const a=document.createElement('article');a.className='card';a.dataset.category=cat;a.innerHTML=`<p class="eyebrow">${org}</p><h3>${title}</h3><p class="accent"><strong>${metric}</strong></p><p>${desc}</p><div class="diagram" aria-label="Illustrative architecture">${steps.map((s,i)=>`${i?'<span class="arrow" aria-hidden="true">→</span>':''}<span class="node">${s}</span>`).join('')}</div><div class="tags">${tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div><details><summary>Technical case study</summary><p>${detail}</p></details>`;el.append(a)});
const skills={'Generative AI & Agentic AI':'LLMs, LangChain, LangGraph, LangSmith, Multimodal RAG, MCP, Prompt Engineering, Agent2Agent (A2A), AutoGen, CrewAI','Machine Learning & Deep Learning':'Regression, Classification, Clustering, Neural Networks, Scikit-learn, TensorFlow, Keras, PyTorch, Transformers, NLP, spaCy, NLTK','Data Engineering & Programming':'Python, R, SQL, Pandas, NumPy, Spark, Snowflake, Fabric','Cloud & Ops':'Azure, AWS, Databricks, FastAPI, Airflow, Docker, MLflow, CI/CD','Analytics & Decision Science':'Statistics, Forecasting, Matplotlib, Power BI, Excel, PowerPoint','Engineering & Leadership':'Git, Jira, Stakeholder management, Cross-functional collaboration, Excellent Communication'};
// One-row skill previews, recalculated whenever their container changes width.
function compactSkills(row, values){
 row.classList.add("compact-row");
 const chips=values.map(t=>{const x=document.createElement('span');x.className='tag';x.textContent=t;x.title=t;row.append(x);return x});
 const more=document.createElement('button');more.className='skill-more';more.type='button';more.textContent='+ All skills';more.setAttribute('aria-expanded','false');row.append(more);
 let expanded=false;
 function fit(){if(!row.clientWidth)return;row.classList.toggle('expanded',expanded);chips.forEach(x=>x.hidden=false);more.hidden=true;if(expanded){more.hidden=false;more.textContent='Show less';return}const gap=parseFloat(getComputedStyle(row).columnGap)||0;const widths=chips.map(x=>x.getBoundingClientRect().width);const available=row.clientWidth;if(widths.reduce((a,b)=>a+b,0)+gap*Math.max(0,chips.length-1)<=available)return;more.hidden=false;more.textContent='+ All skills';const reserve=more.getBoundingClientRect().width+gap;let used=0,shown=0;chips.forEach((x,i)=>{if(shown===i&&used+widths[i]+reserve<=available){used+=widths[i]+gap;shown++}else{x.hidden=true}});more.title=`Show all ${values.length} skills (${values.length-shown} hidden)`;more.setAttribute('aria-label',more.title)}
 more.onclick=()=>{expanded=!expanded;more.setAttribute('aria-expanded',String(expanded));fit()};new ResizeObserver(fit).observe(row);fit();
}
for(const [k,v] of Object.entries(skills)){const a=document.createElement('article');a.className='card';a.innerHTML=`<h3>${k}</h3><div class="skill-row"></div>`;document.querySelector('#skillgrid').append(a);compactSkills(a.querySelector('.skill-row'),v.split(', '))}
// Explicit project-to-skill mappings use the existing Technical expertise vocabulary.
const projectSkills=[
'LLMs, LangChain, LangGraph, RAG, MCP, Prompt Engineering, Python, SQL, Fabric, Snowflake, Azure, FastAPI',
'LLMs, LangChain, LangGraph, RAG, MCP, Prompt Engineering, Python, Azure, FastAPI',
'Python, SQL, Scikit-learn, Pandas, NumPy, Statistics',
'Python, SQL, Spark, Databricks, AWS, Statistics, MLflow, CI/CD',
'Python, SQL, Spark, Databricks, AWS, RAG, LLMs, Prompt Engineering, MLflow, CI/CD, Scikit-learn',
'Python, NLP, Transformers, AWS, CI/CD, Scikit-learn, Pandas, NumPy',
'Python, Statistics, Forecasting, Excel, Pandas, NumPy'];
const records=cases.map((c,i)=>({company:c[1].split(' · ')[0],type:c[1].split(' · ')[1],name:c[2],skills:[...new Set([...projectSkills[i].split(', '), ...c[6]])]}));
// Combine expertise skills with every project skill, including visible project tags.
const allSkills=[...new Set([...Object.values(skills).flatMap(v=>v.split(', ')), ...records.flatMap(r=>r.skills)])].sort((a,b)=>a.localeCompare(b));
const dimensions=[['company','Company'],['type','Project Type'],['name','Project Name'],['skills','Skills']];
const selections=Object.fromEntries(dimensions.map(([key])=>[key,new Set()]));
const controls=[];
function applyFilters(){let count=0;records.forEach((r,i)=>{const match=dimensions.every(([key])=>!selections[key].size||[...selections[key]].some(v=>key==='skills'?r.skills.includes(v):r[key]===v));el.children[i].hidden=!match;if(match)count++});document.querySelector('#resultCount').textContent=`Showing ${count} of ${records.length} projects`;document.querySelector('#noResults').hidden=count!==0;controls.forEach(({key,label,caption,checks,button})=>{const n=selections[key].size;caption.textContent=n?`${label} (${n})`:label;button.title=n?[...selections[key]].join(', '):label;checks.forEach(c=>c.checked=selections[key].has(c.value))})}
function closeMenus(except){controls.forEach(c=>{if(c!==except){c.menu.hidden=true;c.button.setAttribute('aria-expanded','false')}})}
for(const [key,label] of dimensions){const values=key==='skills'?allSkills:[...new Set(records.map(r=>r[key]))].sort((a,b)=>a.localeCompare(b));const wrapper=document.createElement('div');wrapper.className='filter';wrapper.innerHTML=`<button type="button" aria-expanded="false" aria-controls="menu-${key}"><span>${label}</span><span aria-hidden="true">▾</span></button><div class="filter-menu" id="menu-${key}" hidden><input class="filter-search" type="search" placeholder="Search ${label.toLowerCase()}" aria-label="Search ${label}"><div class="filter-options" role="group" aria-label="${label} options"></div></div>`;document.querySelector('#filters').append(wrapper);const button=wrapper.querySelector('button'),menu=wrapper.querySelector('.filter-menu'),search=wrapper.querySelector('input'),options=wrapper.querySelector('.filter-options'),checks=[];const control={key,label,caption:button.firstElementChild,button,menu,checks};controls.push(control);values.forEach(v=>{const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.value=v;l.append(c,document.createTextNode(v));options.append(l);checks.push(c);c.onchange=()=>{if(c.checked)selections[key].add(v);else selections[key].delete(v);applyFilters()}});search.oninput=()=>{checks.forEach(c=>c.parentElement.hidden=!c.value.toLowerCase().includes(search.value.toLowerCase()))};button.onclick=()=>{const open=menu.hidden;closeMenus(control);menu.hidden=!open;button.setAttribute('aria-expanded',String(open));if(open)search.focus()};wrapper.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenus();button.focus()}})}
document.addEventListener('click',e=>{if(!e.target.closest('.filter'))closeMenus()});document.querySelector('#resetFilters').onclick=()=>{Object.values(selections).forEach(v=>v.clear());controls.forEach(c=>{const input=c.menu.querySelector('.filter-search');input.value='';input.oninput()});closeMenus();applyFilters()};
// Compact the project card tags as well as the expertise section.
Array.from(el.children).forEach((card,i)=>{const row=card.querySelector('.tags');row.className='skill-row';row.replaceChildren();compactSkills(row,cases[i][6])});applyFilters();

const root=document.documentElement;try{root.dataset.theme=localStorage.getItem('theme')||'dark'}catch{}document.querySelector('#theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('theme',root.dataset.theme)}catch{}};
// Each navigation link opens a dedicated view; hash URLs support browser history.
const views = [...document.querySelectorAll('main > section')];
const navigation = [...document.querySelectorAll('nav a[href^="#"]')];
function showView() {
  const id = location.hash.slice(1);
  const chosen = views.find(v => v.id === id) || views.find(v => v.id === 'home');
  views.forEach(v => v.hidden = v !== chosen);
  navigation.forEach(a => {
    if (a.hash === '#' + chosen.id) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  closeMenus();
  window.scrollTo({top: 0, behavior: 'instant'});
}
window.addEventListener('hashchange', showView);
showView();

// Career entries: two initial points, with remaining points inserted before the control.
document.querySelectorAll('.job ul').forEach(list => {
  const extra = [...list.children].slice(2);
  if (!extra.length) return;
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'skill-more';
  button.textContent = '+ Show more'; button.setAttribute('aria-expanded', 'false');
  extra.forEach(li => li.hidden = true);
  list.after(button);
  button.onclick = () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    extra.forEach(li => li.hidden = expanded);
    button.setAttribute('aria-expanded', String(!expanded));
    button.textContent = expanded ? '+ Show more' : 'Show less';
  };
});

// Route previews keep each step and its incoming arrow together.
document.querySelectorAll('.diagram').forEach((row, index) => {
  row.replaceChildren();
  const items = cases[index][5].map((step, i) => {
    const item = document.createElement('span'); item.className = 'route-step';
    if (i) { const arrow = document.createElement('span'); arrow.className = 'arrow'; arrow.textContent = '→'; arrow.setAttribute('aria-hidden','true'); item.append(arrow); }
    const node = document.createElement('span'); node.className = 'node'; node.textContent = step; item.append(node); row.append(item); return item;
  });
  const more = document.createElement('button'); more.type = 'button'; more.className = 'skill-more'; row.append(more);
  let expanded = false;
  function fit() {
    if (!row.clientWidth) return;
    row.classList.toggle('expanded', expanded);
    items.forEach(item => item.hidden = false); more.hidden = true;
    more.textContent = expanded ? 'Show less' : '+ Show more';
    more.setAttribute('aria-expanded', String(expanded));
    if (expanded) { more.hidden = false; return; }
    const style = getComputedStyle(row), gap = parseFloat(style.columnGap) || 0;
    const width = row.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const widths = items.map(item => item.getBoundingClientRect().width);
    if (widths.reduce((a,b)=>a+b,0) + gap*(items.length-1) <= width) return;
    more.hidden = false;
    const limit = width - more.getBoundingClientRect().width - gap;
    let used = 0, overflow = false;
    items.forEach((item,i) => { if (overflow || used + widths[i] > limit) { item.hidden = true; overflow = true; } else used += widths[i] + gap; });
  }
  more.onclick = () => { expanded = !expanded; fit(); };
  new ResizeObserver(fit).observe(row); fit();
});

// Copy email and announce a transient popup only after successful copying.
let toastTimer;
const toast = document.querySelector('#email-toast');
document.querySelectorAll('[data-copy-email]').forEach(button => button.addEventListener('click', async event => {
  event.preventDefault();
  const email = 'vrsreddy775@gmail.com';
  try { await navigator.clipboard.writeText(email); toast.textContent = 'Email copied'; }
  catch { toast.textContent = 'Copy unavailable. Email: ' + email; }
  toast.hidden = false; clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.hidden = true, 3500);
}));
