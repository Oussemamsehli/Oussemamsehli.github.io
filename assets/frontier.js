// THE DIGITAL FRONTIER — interactions for oussemamsehli.github.io (no dependencies).
(()=>{
const $=id=>document.getElementById(id),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;
const REDUCE=root.classList.contains('reduce');
const FINE=matchMedia('(hover: hover) and (pointer: fine)').matches;
const track=p=>{try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:p,title:p,event:true});}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ── Language ────────────────────────────────────────────────────────────────
let L='fr';
try{L=localStorage.getItem('lang')||((navigator.language||'fr').toLowerCase().startsWith('fr')?'fr':'en');}catch(e){}
{const q=new URLSearchParams(location.search).get('lang');if(q==='fr'||q==='en')L=q;}
const fr=()=>L==='fr';
const T=(a,b)=>fr()?a:b;

// ── Text splitting (words wrapped for masked reveals) ───────────────────────
const splitWords=(el,cls)=>{
  const walk=n=>{[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){if(!c.textContent.trim())return;const f=document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return;}
        const o=document.createElement('span');o.className=cls;if(cls==='w'){const i=document.createElement('span');i.textContent=w;o.append(i);}else o.textContent=w;f.append(o);});
      c.replaceWith(f);}
    else if(c.nodeType===1&&c.tagName!=='BR')walk(c);});};
  walk(el);
};

// ── Universe data (from the CV only) ────────────────────────────────────────
const DOM=[
 {id:'devsecops',x:.5,y:.42,fr:['DevSecOps','La sécurité dans le pipeline, à chaque push : secrets, dépendances, images, configurations.'],en:['DevSecOps','Security inside the pipeline, on every push: secrets, dependencies, images, configuration.'],
  tools:['Gitleaks','Trivy','OWASP ZAP','SonarQube','Checkov'],proj:['core-edge','energysense','trustedwork']},
 {id:'cloud',x:.21,y:.24,fr:['Infrastructure cloud','Monter et superviser l\'infrastructure : public, privé, hybride.'],en:['Cloud infrastructure','Building and monitoring infrastructure: public, private, hybrid.'],
  tools:['AWS','Azure','OpenStack','Scaleway','Prometheus','Grafana','Loki','Zabbix'],proj:['trustedwork','tier3','core-edge']},
 {id:'k8s',x:.2,y:.72,fr:['Kubernetes','Orchestrer des conteneurs, du cluster monté avec kubeadm au service managé.'],en:['Kubernetes','Orchestrating containers, from a kubeadm-built cluster to a managed service.'],
  tools:['Kubernetes','kubeadm','Scaleway Kapsule','Docker','Kustomize'],proj:['trustedwork','core-edge','energysense']},
 {id:'gitops',x:.52,y:.84,fr:['GitOps','Git comme source de vérité : ce qui est dans le dépôt est ce qui tourne.'],en:['GitOps','Git as the source of truth: what is in the repository is what runs.'],
  tools:['ArgoCD','Kustomize','Git'],proj:['energysense','core-edge']},
 {id:'auto',x:.83,y:.68,fr:['Automatisation','Tout en code : pipelines, infrastructure, scripts.'],en:['Automation','Everything as code: pipelines, infrastructure, scripts.'],
  tools:['GitLab CI','GitHub Actions','Jenkins','Terraform','Ansible','OpenStack Heat','Python','Bash'],proj:['energysense','core-edge','trustedwork']},
 {id:'sec',x:.82,y:.2,fr:['Sécurité','Chaîne d\'approvisionnement et durcissement : signer, tracer, protéger.'],en:['Security engineering','Supply chain and hardening: sign, trace, protect.'],
  tools:['Cosign','Syft · SBOM','fail2ban','Linux','Git history audit'],proj:['energysense','core-edge']}
];
const EDGES=[['devsecops','cloud'],['devsecops','k8s'],['devsecops','gitops'],['devsecops','auto'],['devsecops','sec'],['cloud','k8s'],['k8s','gitops'],['gitops','auto'],['auto','sec'],['cloud','sec']];
const PNAME={'core-edge':['Core-Edge · stage DevSecOps','Core-Edge · DevSecOps internship'],'energysense':['EnergySense','EnergySense'],'trustedwork':['TrustedWork','TrustedWork'],'tier3':['Data center Tier III','Tier III data center']};
let uniSel='devsecops';
const W=1000,H=740;
const satPos=(d,i,n)=>{const a=-Math.PI/2+i*(2*Math.PI/n)+(d.x>.5?.3:-.3),r=n>6?118:100;return [d.x*W+Math.cos(a)*r*(1+(i%2)*.18),d.y*H+Math.sin(a)*r*.82*(1+(i%2)*.18)];};
const renderUni=()=>{
  const svg=$('unisvg'),by=Object.fromEntries(DOM.map(d=>[d.id,d]));
  let s='';
  EDGES.forEach(([a,b])=>{const A=by[a],B=by[b];const hot=a===uniSel||b===uniSel;
    const mx=(A.x+B.x)/2*W,my=(A.y+B.y)/2*H-40;
    s+=`<path class="edge${hot?' hot':''}" d="M${A.x*W} ${A.y*H} Q${mx} ${my} ${B.x*W} ${B.y*H}"/>`;
    if(hot&&!REDUCE)s+=`<circle class="pulse" r="3"><animateMotion dur="${2.4+Math.random()*1.6}s" repeatCount="indefinite" path="M${A.x*W} ${A.y*H} Q${mx} ${my} ${B.x*W} ${B.y*H}"${a===uniSel?'':' keyPoints="1;0" keyTimes="0;1" calcMode="linear"'}/></circle>`;});
  DOM.forEach(d=>{const on=d.id===uniSel;s+=`<g class="${on?'on':''}">`;
    d.tools.forEach((t,i)=>{const [x,y]=satPos(d,i,d.tools.length);const right=x>=d.x*W;
      s+=`<line class="sat-l" x1="${d.x*W}" y1="${d.y*H}" x2="${x}" y2="${y}"/><rect class="sat" x="${x-3}" y="${y-3}" width="6" height="6"/><text class="sat-t" x="${x+(right?10:-10)}" y="${y+4}" text-anchor="${right?'start':'end'}">${esc(t)}</text>`;});
    s+='</g>';});
  svg.innerHTML=s;
  const box=$('uninodes');
  if(!box.children.length)box.innerHTML=DOM.map(d=>`<button type="button" class="dn" data-d="${d.id}" style="left:${d.x*100}%;top:${d.y*100}%" aria-pressed="false" data-cursor=""><i aria-hidden="true"></i><span></span></button>`).join('');
  $$('.dn',box).forEach(b=>{const d=by[b.dataset.d];b.querySelector('span').textContent=d[L][0];b.classList.toggle('on',d.id===uniSel);b.setAttribute('aria-pressed',d.id===uniSel);b.dataset.cursor=T('Explorer','Explore');});
  $('stage').classList.add('focus');
  const d=by[uniSel],p=$('unipanel');
  p.innerHTML=`<div class="swap"><span class="k mono">${T('Territoire','Territory')} ${String(DOM.indexOf(d)+1).padStart(2,'0')} / 06</span><h3>${esc(d[L][0])}</h3><p class="d">${esc(d[L][1])}</p>
   <div class="tools">${d.tools.map(t=>`<span>${esc(t)}</span>`).join('')}</div>
   <div class="proj"><span class="mono" style="color:var(--soft);display:block;margin-bottom:8px">${T('Dans mes projets','In my projects')}</span>${d.proj.map(id=>`<a href="#${id}"><span>${esc(PNAME[id][fr()?0:1])}</span><small>${T('Étude','Case')} →</small></a>`).join('')}</div></div>`;
};
$('uninodes').addEventListener('click',e=>{const b=e.target.closest('.dn');if(!b)return;uniSel=b.dataset.d;renderUni();track('home/universe/'+uniSel);});
// depth parallax on the stage
if(FINE&&!REDUCE){const st=$('stage');st.addEventListener('pointermove',e=>{const r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  $('unisvg').style.transform=`translate(${x*-10}px,${y*-8}px)`;$('uninodes').style.transform=`translate(${x*12}px,${y*9}px)`;});
  st.addEventListener('pointerleave',()=>{$('unisvg').style.transform='';$('uninodes').style.transform='';});
  $('unisvg').style.transition=$('uninodes').style.transition='transform .6s cubic-bezier(.16,1,.3,1)';}

// ── Pipeline (a visual demonstration; real links sit below it) ──────────────
const ST=[
 {k:'code',fr:['Code','git push','Tout part d\'un commit : code applicatif, Dockerfile, manifestes Kubernetes et Terraform versionnés ensemble.','Dépôt Git sur GitHub ; chaque push déclenche le pipeline.','Déclenche Build.'],
  en:['Code','git push','Everything starts with a commit: application code, Dockerfile, Kubernetes manifests and Terraform, versioned together.','Git repository on GitHub; every push triggers the pipeline.','Triggers Build.'],tools:['Git','GitHub']},
 {k:'build',fr:['Build','Jenkins · Actions','Construire une image reproductible et minimale.','Image Docker non root (uid 10001), paquets mis à jour au build ; Jenkins côté livraison, GitHub Actions côté publication.','Produit l\'artefact que Scan va contrôler.'],
  en:['Build','Jenkins · Actions','Build a reproducible, minimal image.','Non-root Docker image (uid 10001), packages upgraded at build time; Jenkins for delivery, GitHub Actions for publishing.','Produces the artefact that Scan will check.'],tools:['Docker','Jenkins','GitHub Actions']},
 {k:'scan',fr:['Scan','Gitleaks · Trivy · Checkov','La porte de sécurité : rien ne passe avec un secret ou une CVE critique.','Gitleaks cherche les secrets dans le code, Trivy bloque l\'image sur CVE critique, Checkov contrôle le Terraform. Les mêmes contrôles tournent chez Core-Edge sur 7 dépôts GitLab.','Si Scan échoue, rien n\'est signé ni déployé.'],
  en:['Scan','Gitleaks · Trivy · Checkov','The security gate: nothing passes with a secret or a critical CVE.','Gitleaks looks for secrets in the code, Trivy blocks the image on a critical CVE, Checkov checks the Terraform. The same gates run at Core-Edge across 7 GitLab repositories.','If Scan fails, nothing is signed or deployed.'],tools:['Gitleaks','Trivy','Checkov','OWASP ZAP']},
 {k:'sign',fr:['Sign','Cosign · Syft','Prouver d\'où vient l\'image et ce qu\'elle contient.','Cosign signe l\'image en mode keyless (identité OIDC de GitHub, aucune clé à stocker), Syft génère le SBOM, attesté avec l\'image sur GHCR.','Seule une image scannée arrive ici ; sa provenance devient vérifiable.'],
  en:['Sign','Cosign · Syft','Prove where the image comes from and what it contains.','Cosign signs the image keylessly (GitHub OIDC identity, no key to store), Syft generates the SBOM, attested alongside the image on GHCR.','Only a scanned image reaches this stage; its provenance becomes verifiable.'],tools:['Cosign','Syft','GHCR']},
 {k:'deploy',fr:['Deploy','ArgoCD · Kustomize','Le cluster converge vers ce que dit Git, sans kubectl à la main.','ArgoCD synchronise les manifestes Kubernetes depuis le dépôt (GitOps) ; Kustomize gère les environnements.','Ce qui tourne est observé par Monitor.'],
  en:['Deploy','ArgoCD · Kustomize','The cluster converges on what Git says, with no hand-run kubectl.','ArgoCD syncs the Kubernetes manifests from the repository (GitOps); Kustomize handles environments.','What runs is watched by Monitor.'],tools:['ArgoCD','Kustomize','Kubernetes']},
 {k:'monitor',fr:['Monitor','Prometheus · Grafana','Voir ce qui tourne, et ce qui casse, avant l\'utilisateur.','Prometheus, Grafana et Loki ; chez Core-Edge, un dashboard des pipelines CI/CD. Ce site a sa propre page de statut, réelle.','Les alertes redeviennent des commits : la boucle repart.'],
  en:['Monitor','Prometheus · Grafana','See what runs, and what breaks, before users do.','Prometheus, Grafana and Loki; at Core-Edge, a dashboard of the CI/CD pipelines. This site has its own real status page.','Alerts become commits again: the loop restarts.'],tools:['Prometheus','Grafana','Loki']}
];
let pSel=2,pRun=0;
const renderTrack=()=>{
  const tr=$('track');let bs=$$('.st',tr);
  if(!bs.length){bs=ST.map((s,i)=>{const b=document.createElement('button');b.type='button';b.className='st'+(i===pSel?' sel':'');b.dataset.i=i;b.setAttribute('aria-pressed',i===pSel);tr.append(b);return b;});}
  bs.forEach((b,i)=>{const s=ST[i];b.dataset.cursor=T('Détail','Detail');b.innerHTML=`<span class="n mono">0${i+1}</span><span class="dot" aria-hidden="true"></span><b>${esc(s[L][0])}</b><small>${esc(s[L][1])}</small>`;});
};
const renderDetail=()=>{const s=ST[pSel],d=s[L];
  $('pdetail').innerHTML=`<div class="swap"><span class="mono" style="color:var(--soft)">${T('Étape','Stage')} 0${pSel+1} / 06</span><h3 style="margin-top:10px">${esc(d[0])}</h3></div>
  <div class="swap"><h4 class="mono">${T('Rôle','Purpose')}</h4><p>${esc(d[2])}</p><h4 class="mono" style="margin-top:18px">${T('Mise en œuvre','Implementation')}</h4><p>${esc(d[3])}</p></div>
  <div class="swap"><h4 class="mono">${T('Outils','Tools')}</h4><div class="tools" style="display:flex;flex-wrap:wrap;gap:6px">${s.tools.map(t=>`<span class="mono" style="border:1px solid var(--line2);padding:5px 9px;letter-spacing:.02em;text-transform:none;color:var(--paper)">${esc(t)}</span>`).join('')}</div><p class="rel">↳ ${esc(d[4])}</p></div>`;};
$('track').addEventListener('click',e=>{const b=e.target.closest('.st');if(!b)return;pSel=+b.dataset.i;$$('.st').forEach((n,i)=>{n.classList.toggle('sel',i===pSel);n.setAttribute('aria-pressed',i===pSel);});renderDetail();});
let vState='';
const setVerdict=st=>{vState=st;const v=$('verdict');
  const M={run:['',T('Pipeline en cours…','Pipeline running…')],
   ok:['ok',T('<b>✓ Livré</b> · scanné, signé, SBOM attesté, synchronisé par ArgoCD.','<b>✓ Shipped</b> · scanned, signed, SBOM attested, synced by ArgoCD.')],
   secret:['ko',T('<b>✕ Bloqué à Scan</b> · Gitleaks a trouvé un secret dans le commit. Rien n\'est signé ni déployé.','<b>✕ Blocked at Scan</b> · Gitleaks found a secret in the commit. Nothing is signed or deployed.')],
   cve:['ko',T('<b>✕ Bloqué à Scan</b> · Trivy a trouvé une CVE critique dans l\'image. Rien n\'est signé ni déployé.','<b>✕ Blocked at Scan</b> · Trivy found a critical CVE in the image. Nothing is signed or deployed.')]};
  const m=M[st];if(!m)return;v.className='verdict mono '+m[0];v.innerHTML=m[1];};
const runPipe=async mode=>{
  const run=++pRun,sts=$$('.st'),art=$('art'),fill=$('pfill'),v=$('verdict');
  $$('.pipe-ctl button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.run===mode));
  sts.forEach(n=>n.classList.remove('pass','run','fail'));art.classList.toggle('bad',mode!=='clean');v.className='verdict mono';
  setVerdict('run');track('home/pipeline/'+mode);
  const sleep=ms=>new Promise(r=>setTimeout(r,REDUCE?0:ms));
  const vert=matchMedia('(max-width:760px)').matches;
  const failAt=mode==='clean'?-1:2;
  for(let i=0;i<ST.length;i++){
    if(run!==pRun)return;
    const n=sts[i];n.classList.add('run');
    if(!vert){const r=n.getBoundingClientRect(),tr=$('track').getBoundingClientRect();art.style.transform=`translateX(${r.left-tr.left+22}px) rotate(45deg)`;
      fill.style.transform=`scaleX(${(r.left-tr.left+22)/tr.width})`;}else fill.style.transform=`scaleY(${(i+1)/ST.length})`;
    fill.style.transition=REDUCE?'none':'transform .9s cubic-bezier(.16,1,.3,1)';
    await sleep(750);n.classList.remove('run');
    if(i===failAt){n.classList.add('fail');pSel=i;$$('.st').forEach((m,k)=>m.classList.toggle('sel',k===i));renderDetail();
      setVerdict(mode);
      return;}
    n.classList.add('pass');
  }
  setVerdict('ok');
};
$$('.pipe-ctl button').forEach(b=>b.addEventListener('click',()=>runPipe(b.dataset.run)));

// ── Path: the frontier line ─────────────────────────────────────────────────
const renderLine=()=>{const y0=2018,y1=2027.6,x=y=>((y-y0)/(y1-y0)*1000);
  const ev=[[2023.55,'easyTEK',false],[2025.55,'ASE',false],[2026.55,'Core-Edge',true],[2027.5,T('Dispo','Avail.'),true]];
  let s=`<svg viewBox="0 0 1000 120" preserveAspectRatio="none" style="height:120px"><line class="base" x1="0" y1="60" x2="1000" y2="60"/>
   <path class="seg field" d="M0 60 H${x(2022.6)}"/><path class="seg school" d="M${x(2022.7)} 60 H1000"/></svg>`;
  s+=`<div style="position:absolute;inset:0">`;
  const lab=(px,txt,top,cls)=>`<span class="mono" style="position:absolute;left:${px/10}%;top:${top}px;transform:translateX(${px>900?'-100%':px<60?'0':'-50%'});white-space:nowrap;color:${cls}">${esc(txt)}</span>`;
  [2018,2020,2022,2024,2026].forEach(y=>{s+=lab(x(y),y,82,'var(--dim)');});
  s+=lab(x(2020.2),T('Terrain','Field'),26,'var(--soft)')+lab(x(2024.4),'ESPRIT · Cloud',26,'var(--blue)');
  ev.forEach(([y,t,hi])=>{s+=`<span style="position:absolute;left:${x(y)/10}%;top:53px;width:13px;height:13px;transform:translate(-50%,0) rotate(45deg);background:${hi?'var(--acid)':'var(--paper)'}"></span>`;s+=lab(x(y),t,100,hi?'var(--paper)':'var(--soft)');});
  s+='</div>';$('pline').innerHTML=s;};

// ── Live systems (real data from the status page) ──────────────────────────
const SYS={site:['Portfolio','Ce site : univers, pipeline, études de cas.','This site: universe, pipeline, case studies.','./'],cv:['CV','Version imprimable, et en texte pour le terminal.','Printable version, and plain text for the terminal.','cv.html'],
  ask:['Ask Oussema','Un assistant IA qui répond à partir de mon CV uniquement.','An AI assistant that answers from my CV only.','ask/'],play:[T('Data center','Data center'),'Mon parcours en petit jeu, avec un pipeline à casser.','My background as a small game, with a pipeline to break.','play/'],
  api:['Ask API','Cloudflare Workers AI : limitation par IP, filtre anti-fuite, tests en CI.','Cloudflare Workers AI: per-IP rate limit, leak filter, tests in CI.','ask/']};
let liveData=null;
const renderLive=()=>{
  const d=liveData,box=$('sys');
  const stats=id=>{if(!d||!d.checks||!d.services)return null;const k=d.services.indexOf(id);if(k<0)return null;let ok=0,n=0,last=null;
    for(const [,row] of d.checks){const r=row[k];if(r){n++;ok+=r[0];last=r;}}return n?{pct:100*ok/n,ms:last?last[1]:null,up:last?!!last[0]:true}:null;};
  const fmt=p=>p.toLocaleString(fr()?'fr-FR':'en-GB',{maximumFractionDigits:p===100?0:2})+(fr()?' %':'%');
  box.innerHTML=Object.keys(SYS).map((id,i)=>{const s=SYS[id],st=stats(id);
    return `<div class="sys-row"><span class="i mono">0${i+1}</span><b>${esc(id==='play'?T('Data center','Data center'):s[0])}</b><p>${esc(fr()?s[1]:s[2])}</p>
    <span class="up mono${st&&!st.up?' bad':''}">${st?(st.up?'● ':'✕ ')+fmt(st.pct)+T(' · 30 j',' · 30 d'):'—'}</span><span class="ms mono">${st&&st.ms?st.ms+' ms':''}</span><span class="go" aria-hidden="true">↗</span>
    <a class="cover" href="${s[3]}" data-cursor="${T('Ouvrir','Open')}"><span class="sr">${esc(s[0])}</span></a></div>`;}).join('');
  // hero chip
  const el=$('live');if(!d||!d.checks||!d.checks.length){el.hidden=true;return;}
  const last=d.checks[d.checks.length-1][1],down=last.filter(r=>r&&!r[0]).length,total=last.filter(Boolean).length;
  let ok=0,n=0;for(const [,row] of d.checks)for(const r of row)if(r){n++;ok+=r[0];}
  el.classList.toggle('down',down>0);
  $('livetxt').textContent=down?T(`${down} service(s) perturbé(s) · statut`,`${down} service(s) disrupted · status`):T(`${total}/${total} services en ligne · ${fmt(n?100*ok/n:100)} sur 30 j`,`${total}/${total} services up · ${fmt(n?100*ok/n:100)} over 30 d`);
  el.hidden=false;
};
fetch('https://raw.githubusercontent.com/Oussemamsehli/Oussemamsehli.github.io/status-data/status.json?t='+Math.floor(Date.now()/60000),{cache:'no-store'})
  .then(r=>r.ok?r.json():null).then(d=>{liveData=d;renderLive();}).catch(()=>{});

// ── Ask Oussema ─────────────────────────────────────────────────────────────
const ASK_API='https://ask-oussema.oussema.workers.dev';
const AT={fr:{chips:["A-t-il de l'expérience en sécurité CI/CD ?","Est-il disponible pour un poste en France ?","Qu'a-t-il fait avec Kubernetes ?"],ph:'Ex. : A-t-il déjà utilisé ArgoCD ?',lbl:'Votre question',send:'Envoyer →',note:"Assistant IA, il peut se tromper : il répond uniquement à partir de mon CV. Contact direct : oussema.msehli@esprit.tn",wait:'Je cherche dans le CV…',err:{rate_limited:'Trop de questions à la suite : réessayez dans une minute.',unavailable:"L'assistant est indisponible pour le moment. Écrivez-moi : oussema.msehli@esprit.tn",def:'Une erreur est survenue. Écrivez-moi : oussema.msehli@esprit.tn'}},
en:{chips:['Does he have CI/CD security experience?','Is he available for a role in Germany?','What has he done with Kubernetes?'],ph:'E.g. Has he used ArgoCD?',lbl:'Your question',send:'Send →',note:'AI assistant, it can make mistakes: it answers from my CV only. Direct contact: oussema.msehli@esprit.tn',wait:'Looking through the CV…',err:{rate_limited:'Too many questions in a row: try again in a minute.',unavailable:'The assistant is unavailable right now. Email me: oussema.msehli@esprit.tn',def:'Something went wrong. Email me: oussema.msehli@esprit.tn'}}};
const askHist=[];let askBusy=false;
const askMsg=(cls,text)=>{const d=document.createElement('div');d.className='msg '+cls;d.textContent=text;$('asklog').append(d);$('asklog').scrollTop=$('asklog').scrollHeight;return d;};
const askI18n=()=>{const t=AT[L];$('askq').placeholder=t.ph;$('asklbl').textContent=t.lbl;$('asksend').textContent=t.send;$('asknote').textContent=t.note;
  $('askchips').replaceChildren(...t.chips.map(q=>{const b=document.createElement('button');b.type='button';b.textContent=q;b.addEventListener('click',()=>ask(q));return b;}));};
const ask=async q=>{q=q.trim().slice(0,500);if(!q||askBusy)return;askBusy=true;$('asksend').disabled=true;$('askq').value='';track('ask/question');
  askMsg('user',q);const w=askMsg('bot wait',AT[L].wait);const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),25000);
  try{const r=await fetch(ASK_API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q,history:askHist.slice(-6)}),signal:ctl.signal});
    const d=await r.json().catch(()=>({}));
    if(r.ok&&typeof d.answer==='string'){w.className='msg bot';w.textContent=d.answer;askHist.push({role:'user',content:q},{role:'assistant',content:d.answer});}
    else{w.className='msg bot err';w.textContent=AT[L].err[d.error]||AT[L].err.def;}}
  catch(e){w.className='msg bot err';w.textContent=AT[L].err.unavailable;}
  finally{clearTimeout(tm);askBusy=false;$('asksend').disabled=false;}};
$('ask').hidden=false;$('askform').addEventListener('submit',e=>{e.preventDefault();ask($('askq').value);});

// ── Terminal CV ─────────────────────────────────────────────────────────────
const TW={fr:{copy:'Copier la commande',copied:'Copié !',close:'Fermer',full:'Ouvrir cv.txt',hint:'# Essayez dans votre terminal :'},en:{copy:'Copy the command',copied:'Copied!',close:'Close',full:'Open cv.txt',hint:'# Try it in your terminal:'}};
let twRun=0;
const twI18n=()=>{const t=TW[L];$('termcopy').textContent=t.copy;$('termclose').setAttribute('aria-label',t.close);$('termfull').textContent=t.full;};
$('termbtn').addEventListener('click',async()=>{
  const d=$('term'),out=$('termout'),run=++twRun,t=TW[L];if(typeof d.showModal!=='function'){location.href='cv.txt';return;}
  twI18n();track('home/terminal-cv');d.showModal();out.textContent='';
  const sleep=ms=>new Promise(r=>setTimeout(r,REDUCE?0:ms));const line=(cls,txt)=>{const sp=document.createElement('span');sp.className=cls;sp.textContent=txt;out.append(sp);return sp;};
  line('','# '+t.hint.slice(2)+'\n');line('pr','oussema@portfolio:~$ ');const cmd=line('','');const cur=line('cur','');
  for(const ch of 'curl -L oussemamsehli.github.io/cv.txt'){if(run!==twRun)return;cmd.textContent+=ch;await sleep(34);}
  await sleep(300);cur.remove();out.append('\n');
  let txt='';try{const r=await fetch('cv.txt',{cache:'no-store'});txt=r.ok?await r.text():'';}catch(e){}
  if(!txt){line('','curl: (6) Could not resolve host\n');return;}
  const rows=txt.split('\n');for(let k=0;k<rows.length;k++){if(run!==twRun)return;out.append(rows[k]+'\n');if(k<40){out.scrollTop=0;await sleep(24);}}
  line('pr','oussema@portfolio:~$ ');line('cur','');});
$('termclose').addEventListener('click',()=>{twRun++;$('term').close();});
$('term').addEventListener('close',()=>{twRun++;});
$('term').addEventListener('click',e=>{if(e.target.id==='term'){twRun++;e.target.close();}});
$('termcopy').addEventListener('click',async()=>{const b=$('termcopy');try{await navigator.clipboard.writeText('curl -L oussemamsehli.github.io/cv.txt');b.textContent=TW[L].copied;setTimeout(()=>{b.textContent=TW[L].copy;},1600);}catch(e){getSelection().selectAllChildren($('termcmd'));}});

// ── Copy email ──────────────────────────────────────────────────────────────
const toast=m=>{const t=document.querySelector('.toast');t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2200);};
$('copymail').addEventListener('click',async()=>{track('home/copy-email');try{await navigator.clipboard.writeText('oussema.msehli@esprit.tn');toast(T('Email copié ✓','Email copied ✓'));}catch(e){location.href='mailto:oussema.msehli@esprit.tn';}});

// ── Navigation: header, rail, mobile sheet ──────────────────────────────────
const sheet=$('sheet'),menu=$('menu');
const setSheet=o=>{if(o){sheet.hidden=false;requestAnimationFrame(()=>sheet.classList.add('open'));}else{sheet.classList.remove('open');setTimeout(()=>{if(!sheet.classList.contains('open'))sheet.hidden=true;},700);}
  menu.setAttribute('aria-expanded',o);menu.textContent=o?T('Fermer','Close'):'Index';document.body.style.overflow=o?'hidden':'';};
menu.addEventListener('click',()=>setSheet(menu.getAttribute('aria-expanded')!=='true'));
sheet.addEventListener('click',e=>{if(e.target.closest('a'))setSheet(false);});
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setSheet(false);menu.focus();}});
const railLinks=$$('#railnav a');
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)railLinks.forEach(a=>{const on=a.getAttribute('href')==='#'+e.target.id;a.classList.toggle('on',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current');});}),{rootMargin:'-45% 0px -50% 0px'});
['accueil','manifeste','univers','pipeline','projets','parcours','systemes','certifs','contact'].forEach(id=>sio.observe($(id)));

// scroll-linked: header state, rail progress, manifesto words
let words=[];
const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  $('top').classList.toggle('solid',y>innerHeight*.6);
  $('prog').style.transform=`scaleY(${h>0?y/h:0})`;
  const m=$('mtext'),r=m.getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height+innerHeight*.35)));
  const n=Math.round(p*words.length);words.forEach((w,i)=>w.classList.toggle('on',i<n));
};
let ticking=false;addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{onScroll();ticking=false;});},{passive:true});

// ── Reveal observer ─────────────────────────────────────────────────────────
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');rio.unobserve(e.target);}),{rootMargin:'0px 0px -10% 0px'});
const observe=()=>$$('[data-r]:not(.in),.split:not(.in):not(#h1),.stretch:not(.in),.diagram:not(.in),#pline:not(.in)').forEach(el=>rio.observe(el));
const prepDraw=()=>$$('.diagram .draw').forEach(p=>{try{p.style.setProperty('--len',Math.ceil(p.getTotalLength()));}catch(e){}});

// ── Pointer: magnetic + survey cursor ───────────────────────────────────────
if(FINE&&!REDUCE){
  $$('.magnetic').forEach(m=>{const k=m.classList.contains('copy')?.32:.2,lbl=m.querySelector('.lbl');
    m.addEventListener('pointermove',e=>{const r=m.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);m.style.transform=`translate(${dx*k}px,${dy*k}px)`;if(lbl)lbl.style.transform=`translate(${dx*.1}px,${dy*.1}px)`;});
    m.addEventListener('pointerleave',()=>{m.style.transform='';if(lbl)lbl.style.transform='';});m.style.transition='transform .5s cubic-bezier(.16,1,.3,1)';});
  const c=document.querySelector('.cursor'),ct=c.querySelector('.t');document.body.classList.add('has-cursor');
  let x=-99,y=-99,cx=-99,cy=-99;
  addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;c.classList.add('on');},{passive:true});
  document.addEventListener('pointerleave',()=>c.classList.remove('on'));
  const loop=()=>{cx+=(x-cx)*.24;cy+=(y-cy)*.24;c.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop);};loop();
  document.addEventListener('pointerover',e=>{const t=e.target.closest('[data-cursor],a,button,input');
    if(t&&t.tagName==='INPUT'){c.classList.remove('on');return;}
    const lbl=t?(t.dataset.cursor!==undefined?t.dataset.cursor:''):'';ct.textContent=lbl;c.classList.toggle('lbl',!!lbl);});
}

// ── Curtain: entrance, and a closing wipe when leaving for another page ─────
const curtain=document.querySelector('.curtain');
const openCurtain=()=>{if(root.classList.contains('no-curtain')||REDUCE){curtain.classList.add('done');$('h1').classList.add('in');return;}
  requestAnimationFrame(()=>{curtain.classList.add('open');setTimeout(()=>$('h1').classList.add('in'),650);setTimeout(()=>curtain.classList.add('done'),1700);});};
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||REDUCE||e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0||a.target==='_blank')return;
  const u=new URL(a.href,location.href);if(u.origin!==location.origin||u.pathname===location.pathname||/\.(txt|pdf)$/.test(u.pathname))return;
  e.preventDefault();curtain.classList.remove('done','open');curtain.classList.add('closing');curtain.querySelectorAll('i').forEach(i=>{i.style.transform=i===curtain.firstElementChild?'translateY(-100%)':'translateY(100%)';});
  requestAnimationFrame(()=>requestAnimationFrame(()=>{curtain.querySelectorAll('i').forEach(i=>{i.style.transform='none';});}));
  setTimeout(()=>{location.href=a.href;},620);});
addEventListener('pageshow',e=>{if(e.persisted){curtain.classList.remove('closing');curtain.classList.add('done');curtain.querySelectorAll('i').forEach(i=>i.style.transform='');}});

// ── Hero: hand-written WebGL scene (ray-marched modules on a survey grid) ───
const heroGL=()=>{
  const c=$('gl');let g=null;try{g=c.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});}catch(e){}
  if(!g){c.remove();return;}
  const FS=`precision highp float;
uniform vec2 R;uniform float T;uniform vec2 M;uniform float S;
const vec3 BG=vec3(.043,.047,.059);
const float CS=.34; // module size
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float h31(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float sdB(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
float sdRB(vec3 p,vec3 b,float r){return sdB(p,b-r)-r;}
vec3 TP=vec3(1.35,0.,-.4);
vec3 toLocal(vec3 p){p-=TP;p.xz*=rot(.62+T*.03+M.x*.22);return p;}
// stepped monolith: stacked slabs, cut into modules by slots on a CS grid
float mono(vec3 p){
  float d=sdB(p-vec3(0.,-.78,0.),vec3(1.19,.27,1.19));
  d=min(d,sdB(p-vec3(-.17,-.17,-.17),vec3(.85,.34,.85)));
  d=min(d,sdB(p-vec3(-.34,.51,-.34),vec3(.51,.34,.51)));
  d=min(d,sdB(p-vec3(-.51,1.19,-.34),vec3(.34,.34,.34)));
  d=min(d,sdB(p-vec3(-.51,1.70,-.51),vec3(.17,.17,.17)));
  vec3 q=p-CS*floor(p/CS+.5)-vec3(0.,.02,0.); // slots
  vec3 a=abs(q);float sl=min(a.x,min(a.y,a.z))-.012;
  return max(d,-sl);
}
float drift(vec3 p){ // three modules leaving and docking again
  float d=1e3;
  for(int i=0;i<3;i++){float fi=float(i);float k=smoothstep(-.6,1.,sin(T*.45+fi*2.1));
    vec3 home=vec3(.85-fi*.34,.17+fi*.34,.51-fi*.68);vec3 c=home+vec3(.9,.55,.7)*k*(.6+.3*fi);
    vec3 q=p-c;q.xy*=rot(k*.5);q.yz*=rot(k*.3);
    d=min(d,sdRB(q,vec3(.155),.012));}
  return d;
}
vec2 map(vec3 p){vec3 q=toLocal(p);float m=min(mono(q),drift(q));float f=p.y+1.06;return m<f?vec2(m,1.):vec2(f,0.);}
vec3 nrm(vec3 p){vec2 e=vec2(.001,0.);return normalize(vec3(map(p+e.xyy).x-map(p-e.xyy).x,map(p+e.yxy).x-map(p-e.yxy).x,map(p+e.yyx).x-map(p-e.yyx).x));}
float shadow(vec3 ro,vec3 rd){float r=1.,t=.02;for(int i=0;i<28;i++){float h=map(ro+rd*t).x;r=min(r,12.*h/t);t+=clamp(h,.02,.35);if(r<.005||t>7.)break;}return clamp(r,0.,1.);}
float ao(vec3 p,vec3 n){float o=0.,w=1.;for(int i=1;i<6;i++){float h=.04*float(i);o+=(h-map(p+n*h).x)*w;w*=.7;}return clamp(1.-3.*o,0.,1.);}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*R)/R.y;
  vec3 ro=vec3(7.3+M.x*.5,2.5+M.y*.3+S*.8,10.-S*2.8);
  vec3 ta=vec3(1.05,.25,-.4);
  vec3 f=normalize(ta-ro),r=normalize(cross(vec3(0,1,0),f)),u=cross(f,r);
  float asp=R.x/R.y;vec2 sv=uv;sv.x-=asp>1.2?.36*min(1.,(asp-1.2)*1.6+.4):-.05;sv.y-=.04; // keep the structure to the right of the type on wide screens
  vec3 rd=normalize(sv.x*r+sv.y*u+2.5*f);
  float t=0.,m=-1.;
  for(int i=0;i<110;i++){vec2 h=map(ro+rd*t);if(h.x<.0007*t){m=h.y;break;}t+=h.x;if(t>30.)break;}
  vec3 BGL=pow(BG,vec3(2.2));
  vec3 col=BGL;
  vec3 L=normalize(vec3(-.55,.9,.45));
  if(m>-.5){
    vec3 p=ro+rd*t,n=nrm(p);
    float sh=shadow(p+n*.003,L),oc=ao(p,n);
    float dif=max(dot(n,L),0.),fre=pow(1.-max(dot(n,-rd),0.),4.);
    if(m>.5){
      vec3 q=toLocal(p);vec3 id=floor(q/CS+.5);
      vec3 lc=abs(q-id*CS)/(CS*.5-.012);
      float mx=max(lc.x,max(lc.y,lc.z)),mn=min(lc.x,min(lc.y,lc.z)),md=lc.x+lc.y+lc.z-mx-mn;
      float edge=smoothstep(.86,.97,md);
      float hk=h31(id);
      vec3 base=vec3(.012,.013,.016)*(1.+hk*.6);
      col=base*(.25+.75*oc);
      col+=vec3(.82,.78,.70)*dif*sh*.16;
      vec3 hv=normalize(L-rd);col+=vec3(.9,.88,.82)*pow(max(dot(n,hv),0.),60.)*sh*.9;
      col+=vec3(.10,.18,1.)*fre*.35*oc;
      col+=vec3(.82,.78,.70)*edge*(.04+.38*dif*sh);
      // signed module: acid green; a slow blue scan sweeps up the structure
      float sel=step(.975,hk);
      col=mix(col,vec3(.55,1.,.05)*(.25+.75*dif),sel*(.55+.45*sin(T*2.)));
      float band=exp(-pow((q.y+1.1-mod(T*.35,3.4))*7.,2.));
      col+=vec3(.06,.12,1.)*band*.35*oc;
    }else{
      vec2 gp=p.xz*2.;vec2 gg=abs(fract(gp)-.5);float w=.012*t;
      float gl=1.-smoothstep(0.,w,min(gg.x,gg.y)-.0);
      col=vec3(.004,.0045,.006)+vec3(.05,.08,.25)*gl*.12*exp(-.06*t);
      col*=.2+.8*sh;col*=.4+.6*oc;
      // faint reflection of the light
      col+=vec3(.82,.78,.70)*.006*pow(max(dot(reflect(rd,vec3(0,1,0)),L),0.),8.);
    }
    col=mix(col,BGL,1.-exp(-.0035*t*t));
  }
  col+=vec3(.06,.1,.6)*.012*exp(-abs(uv.y+.02)*18.);
  col=pow(col,vec3(.4545));
  col*=1.-.4*dot(uv*.7,uv*.7);
  col+=(fract(sin(dot(gl_FragCoord.xy+fract(T)*100.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014;
  gl_FragColor=vec4(col,1.);
}`;
  const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return g.getShaderParameter(o,g.COMPILE_STATUS)?o:null;};
  const v=sh(g.VERTEX_SHADER,VS),f=sh(g.FRAGMENT_SHADER,FS);if(!v||!f){c.remove();return;}
  const pr=g.createProgram();g.attachShader(pr,v);g.attachShader(pr,f);g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS)){c.remove();return;}g.useProgram(pr);
  const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
  const loc=g.getAttribLocation(pr,'p');g.enableVertexAttribArray(loc);g.vertexAttribPointer(loc,2,g.FLOAT,false,0,0);
  const uR=g.getUniformLocation(pr,'R'),uT=g.getUniformLocation(pr,'T'),uM=g.getUniformLocation(pr,'M'),uS=g.getUniformLocation(pr,'S');
  const small=matchMedia('(max-width:760px)').matches;
  let mx=0,my=0,tx=0,ty=0,vis=true,raf=0;
  if(FINE)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=-(e.clientY/innerHeight*2-1);},{passive:true});
  const size=()=>{const d=Math.min(devicePixelRatio||1,1.25)*(small?.6:.8);c.width=c.clientWidth*d|0;c.height=c.clientHeight*d|0;g.viewport(0,0,c.width,c.height);};
  size();addEventListener('resize',()=>{size();if(REDUCE)draw(performance.now());});
  const t0=performance.now();
  const draw=now=>{mx+=(tx-mx)*.05;my+=(ty-my)*.05;g.uniform2f(uR,c.width,c.height);g.uniform1f(uT,REDUCE?8.:(now-t0)/1000+8.);g.uniform2f(uM,mx,my);g.uniform1f(uS,Math.min(1,Math.max(0,scrollY/innerHeight)));g.drawArrays(g.TRIANGLES,0,3);};
  const frame=now=>{draw(now);raf=vis&&!document.hidden?requestAnimationFrame(frame):0;};
  if(REDUCE){draw(performance.now());return;}
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(frame);}).observe($('accueil'));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&vis&&!raf)raf=requestAnimationFrame(frame);});
  raf=requestAnimationFrame(frame);
};

// ── Apply language (everything text-bearing re-renders here) ────────────────
const tEls=$$('[data-en]');tEls.forEach(e=>{e.dataset.fr=e.innerHTML;});
const aEls=$$('[data-en-aria]');aEls.forEach(e=>{e.dataset.frAria=e.getAttribute('aria-label')||'';});
const META={fr:'Oussema Msehli, ingénieur DevSecOps & Cloud junior. Kubernetes, GitOps, sécurité de la chaîne CI/CD, images signées. Disponible en juillet 2027, mobilité France et Allemagne.',en:'Oussema Msehli, junior DevSecOps & Cloud engineer. Kubernetes, GitOps, CI/CD supply-chain security, signed images. Available from July 2027, open to France and Germany.'};
const lb=$('lang');
const apply=()=>{
  root.lang=L;
  tEls.forEach(e=>{e.innerHTML=L==='en'?e.dataset.en:e.dataset.fr;});
  aEls.forEach(e=>e.setAttribute('aria-label',L==='en'?e.dataset.enAria:e.dataset.frAria));
  document.querySelector('meta[name=description]').setAttribute('content',META[L]);
  lb.textContent=fr()?'EN':'FR';lb.setAttribute('aria-label',fr()?'Switch to English':'Passer en français');lb.setAttribute('lang',fr()?'en':'fr');
  $$('.split').forEach(el=>{const done=el.classList.contains('in');if(!el.querySelector('.w'))splitWords(el,'w');if(done)el.classList.add('in');});
  splitWords($('mtext'),'t');words=$$('#mtext .t');
  renderUni();renderTrack();renderDetail();if(vState)setVerdict(vState);renderLine();renderLive();askI18n();twI18n();prepDraw();observe();onScroll();
  if(menu.getAttribute('aria-expanded')!=='true')menu.textContent='Index';
};
lb.addEventListener('click',()=>{L=fr()?'en':'fr';try{localStorage.setItem('lang',L);}catch(e){}apply();});
apply();heroGL();
(document.fonts?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1500))]):Promise.resolve()).then(openCurtain);
})();
