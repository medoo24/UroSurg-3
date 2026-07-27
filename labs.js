/* Interactive clinical-reasoning labs for congenital urinary anomalies. */
(() => {
  "use strict";
  const $=(s,r=document)=>r.querySelector(s);
  const data=window.VHLabData;
  const safe=window.VHLabUI.escapeHTML;

  function initAnomalyMap(){
    const root=$("#anomaly-map-tool"); if(!root)return;
    const process=$("#anomaly-process",root),focus=$("#anomaly-focus",root),out=$("#anomaly-map-output",root);
    const render=()=>{
      const p=data.anomalyProfiles.find(x=>x.id===process.value)||data.anomalyProfiles[0];
      if(focus.value==="overview") out.innerHTML=`<span class="score-badge">${safe(p.id.toUpperCase())}</span><h3>${safe(p.name)}</h3><p><strong>Examples:</strong> ${safe(p.examples)}</p><div class="callout success"><h3>Core clinical question</h3><p>${safe(p.question)}</p></div>`;
      else if(focus.value==="tests") out.innerHTML=`<h3>${safe(p.name)}: choose tests by question</h3><p>${safe(p.tests)}</p><div class="callout purple"><h3>Before ordering more imaging</h3><p>State the unresolved question: presence, anatomy, drainage, reflux, differential function, outlet obstruction or surgical mapping.</p></div>`;
      else out.innerHTML=`<h3>${safe(p.name)}: risks to actively exclude</h3><p>${safe(p.risk)}</p><div class="callout warning"><h3>Safety check</h3><p>Escalate bilateral severe disease, solitary-kidney obstruction, sepsis with obstruction, anuria, exposed bladder or ambiguous genitalia.</p></div>`;
    };
    process.addEventListener("change",render);focus.addEventListener("change",render);render();
  }

  const clueProfiles=[
    {id:"ectopic",age:["girl"],sign:["continuous"],comp:["none","uti"],title:"Ectopic ureter",why:"Continuous dribbling despite normal voluntary voiding suggests a ureter inserting below the external sphincter, often from an upper moiety in a duplex system.",next:"Ultrasound for duplex anatomy and hydroureteronephrosis; assess moiety function and reflux/obstruction; MR urography if localization remains uncertain."},
    {id:"patent",age:["umbilicus","antenatal"],sign:["urine-umbilicus"],comp:["none","uti"],title:"Patent urachus",why:"A persistent bladder-to-umbilicus channel allows urine to leak from the umbilicus.",next:"Confirm the communication, assess infection and arrange paediatric urology follow-up; persistent symptomatic patency is generally excised after infection control."},
    {id:"exstrophy",age:["antenatal","genital"],sign:["exposed"],comp:["none","solitary","sepsis"],title:"Bladder exstrophy-epispadias complex",why:"Exposed bladder mucosa through a lower abdominal-wall defect is diagnostic of the exstrophy spectrum.",next:"Protect the mucosa with a moist non-adherent barrier and refer immediately to a specialist centre."},
    {id:"hypospadias",age:["genital","antenatal"],sign:["hooded"],comp:["none"],title:"Hypospadias",why:"A ventral meatus with a dorsal hood and possible curvature is the classic pattern.",next:"Do not circumcise. Assess meatus, curvature, glans/plate and testes; proximal disease with bilateral undescended testes needs DSD evaluation."},
    {id:"ectopic-male",age:["boy"],sign:["epididymitis"],comp:["none","uti"],title:"Male ectopic ureter",why:"In boys, ectopic insertion is usually above the external sphincter, so recurrent epididymitis or infection may be more typical than continuous incontinence.",next:"Define single versus duplex anatomy and assess the involved renal unit, seminal tract, reflux and obstruction."},
    {id:"puj",age:["antenatal"],sign:["dilation"],comp:["none","uti","solitary","sepsis"],title:"Antenatal urinary tract dilatation / possible PUJ obstruction",why:"Hydronephrosis is a finding. True obstruction is judged from serial anatomy, symptoms, drainage and differential function.",next:"Standardized postnatal ultrasound; earlier assessment for severe/bilateral/solitary-kidney disease. Add MAG3 or VCUG selectively according to the unresolved question."}
  ];
  function initClue(){
    const root=$("#clue-tool");if(!root)return;
    const age=$("#clue-age",root),sign=$("#clue-sign",root),comp=$("#clue-complication",root),out=$("#clue-output",root);
    const render=()=>{
      const ranked=clueProfiles.map(p=>{let score=0;if(p.age.includes(age.value))score+=4;if(p.sign.includes(sign.value))score+=6;if(p.comp.includes(comp.value))score+=2;return{...p,score}}).sort((a,b)=>b.score-a.score);
      const top=ranked[0],second=ranked[1],confidence=Math.round(top.score/12*100);
      let urgency="Standard specialist pathway";
      if(comp.value==="sepsis")urgency="Urgent drainage/resuscitation pathway";
      else if(comp.value==="solitary")urgency="Prompt specialist assessment—renal reserve is at risk";
      else if(sign.value==="exposed")urgency="Immediate tissue protection and referral";
      out.innerHTML=`<div style="display:flex;gap:.8rem;align-items:center"><span class="score-badge">${confidence}%</span><div><h3 style="margin:0">Best teaching match: ${safe(top.title)}</h3><p class="muted" style="margin:.2rem 0">Pattern score, not diagnostic probability.</p></div></div><div class="result-meter"><span style="width:${confidence}%"></span></div><p>${safe(top.why)}</p><div class="callout ${comp.value==="sepsis"||sign.value==="exposed"?"danger":"warning"}"><h3>${safe(urgency)}</h3><p>${safe(top.next)}</p></div><p><strong>Second consideration:</strong> ${safe(second.title)}. Recheck the exact anatomy, continence pattern, infection history and imaging.</p>`;
    };
    [age,sign,comp].forEach(x=>x.addEventListener("change",render));render();
  }

  function initHydro(){
    const root=$("#hydro-tool");if(!root)return;
    const laterality=$("#hydro-laterality",root),state=$("#hydro-state",root),trend=$("#hydro-trend",root),fn=$("#hydro-function",root),out=$("#hydro-output",root);
    const render=()=>{
      const highReserve=laterality.value==="bilateral"||laterality.value==="solitary";
      const unstable=state.value==="unstable";
      const symptomatic=state.value==="pain-uti";
      const worsening=trend.value==="worse";
      const impaired=fn.value==="under40"||fn.value==="falling";
      if(unstable){out.innerHTML=`<div class="callout danger"><h3>Emergency pattern</h3><p>Oliguria, anuria, sepsis or instability with urinary tract dilatation requires immediate specialist assessment, laboratory evaluation and decompression when obstruction is present.</p></div><p><strong>Priority:</strong> stabilize, treat infection, protect the functioning renal unit and define the level of obstruction.</p>`;return}
      if(highReserve&&(symptomatic||worsening||impaired)){out.innerHTML=`<div class="callout danger"><h3>High-risk renal-reserve pattern</h3><p>Bilateral disease or obstruction in the only functioning kidney plus symptoms, worsening anatomy or impaired function should be escalated promptly.</p></div><p>Use standardized ultrasound and targeted functional/outlet testing; do not wait for repeated deterioration before specialist review.</p>`;return}
      if(symptomatic||worsening||impaired){out.innerHTML=`<div class="callout warning"><h3>Possible clinically significant obstruction</h3><p>${symptomatic?"Symptoms or febrile UTI are present. ":""}${worsening?"Serial dilation is increasing. ":""}${impaired?"Differential function is impaired or falling. ":""}Together these support specialist surgical assessment rather than observation alone.</p></div><p>For confirmed PUJ obstruction, Anderson-Hynes dismembered pyeloplasty is the reference operation.</p>`;return}
      if(fn.value==="unknown"){out.innerHTML=`<div class="callout purple"><h3>Anatomy is stable, but function is not yet defined</h3><p>Continue standardized ultrasound and decide whether MAG3 is needed based on severity, persistence and clinical context. VCUG is selective when reflux or outlet disease is suspected.</p></div>`;return}
      out.innerHTML=`<div class="callout success"><h3>Observation pathway is reasonable</h3><p>A well child with unilateral stable or improving dilatation and preserved stable function can usually undergo structured surveillance.</p></div><p>Document technique, compare serial studies and reassess sooner if pain, febrile UTI, worsening dilatation or renal-function concerns appear.</p>`;
    };
    [laterality,state,trend,fn].forEach(x=>x.addEventListener("change",render));render();
  }

  function initCystic(){
    const root=$("#cystic-tool");if(!root)return;
    const condition=$("#cystic-condition",root),focus=$("#cystic-focus",root),out=$("#cystic-output",root);
    const render=()=>{
      const p=data.cysticProfiles.find(x=>x.id===condition.value)||data.cysticProfiles[0];
      if(focus.value==="inheritance")out.innerHTML=`<h3>${safe(p.name)}: inheritance and mechanism</h3><p><strong>Pattern:</strong> ${safe(p.pattern)}</p><p><strong>Inheritance/mechanism:</strong> ${safe(p.inheritance)}</p><div class="callout warning"><h3>Avoid the old fusion explanation</h3><p>ADPKD and ARPKD are genetic/ciliary disorders; MCDK is developmental dysplasia; a simple cyst is a focal morphological diagnosis.</p></div>`;
      else if(focus.value==="management")out.innerHTML=`<h3>${safe(p.name)}: management</h3><p>${safe(p.management)}</p><p><strong>What else to look for:</strong> ${safe(p.extra)}</p>`;
      else out.innerHTML=`<span class="score-badge">${safe(p.name)}</span><h3>Whole profile</h3><p><strong>Morphology:</strong> ${safe(p.pattern)}</p><p><strong>Inheritance:</strong> ${safe(p.inheritance)}</p><p><strong>Associated features:</strong> ${safe(p.extra)}</p><p><strong>Management:</strong> ${safe(p.management)}</p>`;
    };
    condition.addEventListener("change",render);focus.addEventListener("change",render);render();
  }

  function initRoute(route){
    if(route==="anomaly-map-lab")initAnomalyMap();
    if(route==="clue-decoder")initClue();
    if(route==="hydronephrosis-lab")initHydro();
    if(route==="cystic-lab")initCystic();
  }
  window.VHLabLabs={initRoute};
})();
