/* Structured educational content bank for the Congenital Urinary Tract Lab. */
(() => {
  "use strict";
  const U = window.VHLabUI;
  if (!U) throw new Error("VHLabUI must load before data.js");
  const {section,cards,callout,table,bullets,numbered,flow,routeLinks,badge,stats,compareBars,urinaryDiagram,assessmentCaution} = U;

  const navGroups = [
    {title:"Foundations",items:[
      {id:"overview",label:"Overview & study map"},{id:"core-framework",label:"Core classification"},{id:"embryology",label:"Developmental orientation"},{id:"clinical-consequences",label:"Clinical consequences"}
    ]},
    {title:"Renal formation & structure",items:[
      {id:"agenesis",label:"Renal agenesis & extra kidney"},{id:"mcdk",label:"Multicystic dysplastic kidney"},{id:"adpkd",label:"ADPKD"},{id:"arpkd",label:"ARPKD"},{id:"simple-cyst",label:"Simple renal cyst"}
    ]},
    {title:"Position, ascent & fusion",items:[
      {id:"ectopic-kidney",label:"Ectopic kidney"},{id:"nephroptosis",label:"Nephroptosis"},{id:"horseshoe-kidney",label:"Horseshoe kidney"}
    ]},
    {title:"Pelvis & ureter",items:[
      {id:"bifid-pelvis",label:"Bifid pelvis"},{id:"puj-obstruction",label:"PUJ obstruction"},{id:"duplex-system",label:"Duplex collecting system"},{id:"ectopic-ureter",label:"Ectopic ureter"},{id:"ureterocele-megaureter",label:"Ureterocele & megaureter"}
    ]},
    {title:"Urachus & bladder",items:[
      {id:"urachal-remnants",label:"Urachal remnants"},{id:"bladder-exstrophy",label:"Bladder exstrophy complex"},{id:"bladder-neck",label:"Bladder-neck obstruction"}
    ]},
    {title:"Urethra & penis",items:[
      {id:"phimosis",label:"Phimosis & paraphimosis"},{id:"epispadias",label:"Epispadias"},{id:"hypospadias",label:"Hypospadias"}
    ]},
    {title:"Assessment & revision",items:[
      {id:"antenatal-assessment",label:"Antenatal & newborn assessment"},{id:"imaging-pathway",label:"Imaging pathway"},{id:"surveillance",label:"Long-term surveillance"},{id:"red-flags",label:"Red flags"},{id:"legacy-corrections",label:"Legacy corrections"},{id:"revision-matrix",label:"High-yield revision matrix"}
    ]},
    {title:"Interactive revision",items:[
      {id:"anomaly-map-lab",label:"Anomaly map lab"},{id:"clue-decoder",label:"Clinical clue decoder"},{id:"hydronephrosis-lab",label:"Hydronephrosis triage lab"},{id:"cystic-lab",label:"Cystic disorder comparator"},{id:"clinical-cases",label:"Clinical cases"},{id:"flashcards",label:"Flashcards"},{id:"quiz",label:"Scored quiz"},{id:"sources",label:"Sources & original PDF"}
    ]}
  ];

  const clusters = {
    foundations:["overview","core-framework","embryology","clinical-consequences"],
    renal:["agenesis","mcdk","adpkd","arpkd","simple-cyst"],
    position:["ectopic-kidney","nephroptosis","horseshoe-kidney"],
    upper:["bifid-pelvis","puj-obstruction","duplex-system","ectopic-ureter","ureterocele-megaureter"],
    bladder:["urachal-remnants","bladder-exstrophy","bladder-neck"],
    penile:["phimosis","epispadias","hypospadias"],
    assessment:["antenatal-assessment","imaging-pathway","surveillance","red-flags","legacy-corrections","revision-matrix"],
    revision:["anomaly-map-lab","clue-decoder","hydronephrosis-lab","cystic-lab","clinical-cases","flashcards","quiz","sources"]
  };

  const anomalyProfiles = [
    {id:"number",name:"Formation and number",examples:"Unilateral or bilateral renal agenesis; supernumerary kidney",question:"Is functioning renal tissue present, and is the opposite kidney normal?",tests:"Ultrasound first; kidney function, blood pressure and urinalysis when clinically indicated.",risk:"Bilateral disease, solitary-kidney obstruction and associated genital anomalies."},
    {id:"structure",name:"Differentiation and structure",examples:"Hypoplasia, dysplasia, MCDK, ADPKD, ARPKD, simple or complex cyst",question:"What is current function and what is the long-term renal risk?",tests:"Ultrasound morphology, serum creatinine/eGFR, blood pressure, urine testing; genetics for selected inherited disease.",risk:"Bilateral dysplasia, hypertension, proteinuria, early CKD or syndromic features."},
    {id:"position",name:"Ascent, rotation and fusion",examples:"Pelvic kidney, malrotation, crossed fusion, horseshoe kidney",question:"Is drainage impaired and is the vascular anatomy unusual?",tests:"Ultrasound first; CT/MR urography or vascular mapping only when the anatomical question requires it.",risk:"PUJ obstruction, stones, infection, reflux, unusual vessels and trauma vulnerability."},
    {id:"drainage",name:"Branching and drainage",examples:"Bifid pelvis, duplex ureter, PUJ obstruction, megaureter, ureterocele",question:"Is there obstruction, reflux, infection or declining differential function?",tests:"Serial ultrasound, MAG3 for drainage/function, DMSA for selected cortical questions, VCUG when reflux/outlet disease is suspected.",risk:"Febrile UTI, urosepsis with obstruction, progressive dilatation or functional decline."},
    {id:"termination",name:"Termination and outlet",examples:"Ectopic ureter, urachal remnant, bladder exstrophy, epispadias, hypospadias",question:"Are continence, voiding, genital reconstruction or sexual development affected?",tests:"Focused examination, ultrasound and selective MRI/endoscopy/urodynamics according to the abnormality.",risk:"Continuous dribbling, exposed bladder, ambiguous genitalia, retention or obstructed infected system."}
  ];

  const cysticProfiles = [
    {id:"mcdk",name:"MCDK",pattern:"Usually unilateral, non-functioning dysplastic kidney replaced by non-communicating cysts",inheritance:"Usually sporadic developmental dysplasia",extra:"Ipsilateral ureter often atretic; associated contralateral CAKUT matters",management:"Confirm typical ultrasound appearance, assess the opposite kidney, and usually observe. Nephrectomy is selective, not routine."},
    {id:"adpkd",name:"ADPKD",pattern:"Bilateral enlarging cystic kidneys, often recognized in adulthood",inheritance:"Autosomal dominant; commonly PKD1 or PKD2",extra:"Hypertension, hematuria, stones, infection, liver cysts and selected vascular risks",management:"Risk-stratified CKD care, blood-pressure control, inheritance counselling, complication treatment and selected tolvaptan in suitable adults."},
    {id:"arpkd",name:"ARPKD",pattern:"Bilateral enlarged echogenic kidneys, often presenting antenatally or in childhood",inheritance:"Autosomal recessive; commonly biallelic PKHD1",extra:"Congenital hepatic fibrosis, portal hypertension, neonatal respiratory compromise and hypertension",management:"Multidisciplinary paediatric nephrology, neonatal, hepatology and genetic care; renal replacement therapy when required."},
    {id:"simple",name:"Simple renal cyst",pattern:"Solitary, thin-walled, anechoic lesion without septa, nodules, calcification or enhancement",inheritance:"Usually not inherited, but childhood context matters",extra:"Pain, hemorrhage, infection or obstruction are uncommon; complex morphology changes the problem",management:"Observe a typical asymptomatic cyst. Re-image or refer for symptoms, growth or complex features; aspiration alone recurs often."}
  ];

  const modules = {
    overview:{title:"Congenital Anomalies of the Urinary Tract",kicker:"Interactive urosurgery study lab",summary:"Organize CAKUT by developmental process, connect anatomy to function, and practise the clues that change urgency, imaging and follow-up.",meta:["37 connected modules","12 clinical cases","Offline-first"],body:()=>`
      ${section("Start with the whole tract",`${urinaryDiagram()}${callout("The central model","Move from number and structure to position, fusion, drainage, termination and outlet. At every level, ask whether function is preserved, whether infection or obstruction is present, and whether the opposite kidney is normal.","success")}`)}
      ${section("A practical study sequence",cards([
        {icon:"1",title:"Locate the developmental level",body:`<p>Kidney formation, cystic differentiation, ascent/fusion, collecting-system branching, ureteric termination, bladder/urachus, or urethral outlet.</p>${routeLinks([["core-framework","Open the classification"]])}`},
        {icon:"2",title:"Define function and risk",body:`<p>Look beyond the anatomical label: symptoms, febrile UTI, drainage, reflux, differential function, the opposite kidney, blood pressure and CKD risk.</p>${routeLinks([["imaging-pathway","Build the investigation pathway"]])}`},
        {icon:"3",title:"Recognize urgent patterns",body:`<p>Bilateral severe disease, solitary-kidney obstruction, sepsis with obstruction, anuria, bladder exstrophy and ambiguous genitalia need prompt specialist assessment.</p>${routeLinks([["red-flags","Review red flags"]])}`}
      ]))}
      ${section("What is included",stats([{value:"29",label:"content modules"},{value:"4",label:"interactive reasoning labs"},{value:"60",label:"sectioned flashcards"},{value:"36",label:"quiz questions"}]))}`},

    "core-framework":{title:"Core Classification Framework",kicker:"Foundations · organizing model",summary:"Use a seven-part sequence—number, structure, position, fusion, drainage, termination and outlet—to classify almost every congenital urinary anomaly.",meta:["Exam framework","Organ-based","Function-linked"],body:()=>`
      ${section("Developmental process to clinical question",table(["Process","Examples","Clinical question"],anomalyProfiles.map(p=>[p.name,p.examples,p.question])))}
      ${section("Do not stop at the label",flow([
        {title:"1. Anatomy",body:"What structure is absent, duplicated, ectopic, fused, dilated or externally exposed?"},
        {title:"2. Function",body:"Is renal tissue functioning and is differential function stable?"},
        {title:"3. Flow",body:"Is there obstruction, poor drainage or reflux?"},
        {title:"4. Complications",body:"UTI, stones, hypertension, proteinuria, CKD, continence or genital issues?"},
        {title:"5. Time",body:"Is the finding stable, improving, involuting or deteriorating on serial assessment?"}
      ]))}
      ${assessmentCaution()}`},

    embryology:{title:"Developmental Orientation",kicker:"Foundations · embryology",summary:"Embryology is useful when it explains anatomy, but modern genetics and functional assessment replace several old simplifications.",meta:["Metanephros","Ureteric bud","Modern correction"],body:()=>`
      ${section("Useful developmental anchors",table(["Structure/process","Normal development","Anomalies when disturbed"],[
        ["Metanephric tissue and ureteric bud","Reciprocal induction forms nephrons and collecting system","Agenesis, dysplasia, hypoplasia and collecting-system anomalies"],
        ["Ureteric bud branching","Pelvis, calyces, ureter and collecting ducts develop through branching","Bifid pelvis, duplex system, ectopic ureter and ureterocele"],
        ["Renal ascent and rotation","Kidneys move from pelvis to lumbar position and acquire changing vascular supply","Pelvic ectopia, malrotation, crossed fusion and horseshoe kidney"],
        ["Cloaca, bladder and allantois","Bladder forms and the urachus normally obliterates to the median umbilical ligament","Patent urachus, sinus, cyst, diverticulum and exstrophy spectrum"],
        ["Urethral folds and genital tubercle","Urethra and penis close and remodel","Hypospadias, epispadias and congenital curvature"]
      ]))}
      ${callout("Important correction","ADPKD and ARPKD are inherited genetic/ciliary disorders. They are not explained simply by failed fusion between nephron and collecting tubules.","danger")}
      ${routeLinks([["adpkd","Study ADPKD"],["arpkd","Study ARPKD"],["legacy-corrections","See all corrected legacy statements"]])}`},

    "clinical-consequences":{title:"Clinical Consequences",kicker:"Foundations · why CAKUT matters",summary:"CAKUT ranges from incidental variants to bilateral disease causing pulmonary hypoplasia, infection, obstruction, hypertension and chronic kidney disease.",meta:["Function","Obstruction","Continence"],body:()=>`
      ${section("Four consequence domains",cards([
        {icon:"K",title:"Renal reserve",body:"<p>Solitary kidney, bilateral dysplasia and inherited cystic disease require attention to blood pressure, proteinuria and kidney function over time.</p>"},
        {icon:"↘",title:"Drainage and reflux",body:"<p>Hydronephrosis is not synonymous with obstruction. Serial anatomy, drainage studies, symptoms and function must agree.</p>"},
        {icon:"!",title:"Infection and stones",body:"<p>Stasis, reflux and abnormal anatomy can increase febrile UTI, stone and urosepsis risk.</p>"},
        {icon:"◎",title:"Continence and reconstruction",body:"<p>Ectopic ureter, exstrophy, epispadias and hypospadias may affect voiding, continence, sexual development and psychosocial outcomes.</p>"}
      ]))}
      ${section("Antenatal-to-adult timeline",flow([
        {title:"Antenatal",body:"Dilatation, cystic/dysplastic kidneys, bladder abnormalities and amniotic-fluid changes may be detected."},
        {title:"Neonatal",body:"Confirm anatomy after birth; act early for bilateral/severe disease, oligohydramnios, solitary kidney or instability."},
        {title:"Childhood",body:"Track growth, infection, drainage, function, blood pressure, continence and reconstruction."},
        {title:"Transition",body:"Move lifelong conditions from paediatric to adult nephrology/urology without losing surveillance."}
      ]))}`},

    agenesis:{title:"Renal Agenesis and Supernumerary Kidney",kicker:"Renal formation · number",summary:"The key question is not simply how many kidneys are seen, but whether functioning renal tissue is present and whether the remaining urinary tract is normal.",meta:["Solitary kidney","Potter sequence","Rare extra kidney"],body:()=>`
      ${section("Compare the anomalies",table(["Anomaly","Typical features","Clinical implications"],[
        ["Unilateral renal agenesis","One kidney absent; compensatory hypertrophy of the remaining kidney is common","Confirm the solitary kidney and urinary tract; monitor blood pressure, urine and function according to risk; associated genital anomalies may occur"],
        ["Bilateral renal agenesis","No functioning kidneys; severe oligohydramnios may produce Potter sequence and pulmonary hypoplasia","Usually lethal in the perinatal period without highly specialized fetal/neonatal pathways"],
        ["Supernumerary kidney","A rare additional kidney with a separate or partly separate collecting system and blood supply","Often incidental; treat obstruction, infection or other complications rather than anatomy alone"]
      ]))}
      ${callout("Solitary-kidney principle","Protect renal reserve: avoid missing obstruction, recurrent infection, hypertension, proteinuria or progressive loss of function in the only functioning kidney.","warning")}
      ${routeLinks([["surveillance","Long-term surveillance"],["red-flags","Solitary-kidney red flags"]])}`},

    mcdk:{title:"Multicystic Dysplastic Kidney",kicker:"Renal structure · dysplasia",summary:"MCDK is usually a non-functioning kidney replaced by non-communicating cysts. Modern care centers on the opposite kidney and associated CAKUT, not automatic nephrectomy.",meta:["Usually antenatal","Contralateral kidney","Conservative care"],body:()=>`
      ${section("What to assess",table(["Domain","Current approach"],[
        ["Ultrasound","Confirm the characteristic multicystic appearance, assess involution, and examine the opposite kidney and bladder"],
        ["Renal function","Serum creatinine/eGFR is particularly important in bilateral dysplasia or contralateral abnormality"],
        ["Blood pressure and urine","Individualize follow-up for hypertension, proteinuria, UTI and impaired function"],
        ["Surgery","Routine nephrectomy is not required; consider only for uncertain diagnosis, persistent symptoms, mass effect, refractory hypertension or another specific indication"]
      ]))}
      ${callout("Major modern correction","Typical unilateral MCDK is usually observed. Most involute, and the childhood malignancy risk is extremely low; the contralateral kidney determines prognosis.","success")}
      ${routeLinks([["cystic-lab","Compare cystic disorders"],["legacy-corrections","Review outdated MCDK teaching"]])}`},

    adpkd:{title:"Autosomal Dominant Polycystic Kidney Disease",kicker:"Cystic disease · ADPKD",summary:"ADPKD is an inherited cystic kidney disease, usually related to PKD1 or PKD2, with renal and extrarenal consequences that require risk-stratified lifelong care.",meta:["PKD1 / PKD2","Adult-predominant","Selected tolvaptan"],body:()=>`
      ${section("Core profile",table(["Domain","High-yield point"],[
        ["Presentation","Bilateral enlarging cystic kidneys; hypertension, hematuria, pain, stones, infection and progressive CKD may occur"],
        ["Diagnosis","Family history and imaging are central; genetic testing is useful when diagnosis is uncertain or reproductive/donor decisions depend on it"],
        ["Prognosis","Age-adjusted imaging and clinical/genetic tools can identify people at risk of rapid progression"],
        ["Management","Blood-pressure and cardiovascular risk control, CKD care, inheritance counselling and complication-specific treatment"],
        ["Disease modification","Tolvaptan may be offered to selected adults at risk of rapid progression after shared decision-making and monitoring"],
        ["Intracranial aneurysm","Screening is individualized, especially with personal or family history and other high-risk contexts"]
      ]))}
      ${callout("Diet and fluid update","Avoid blanket advice to drink excessive water or follow a low-protein diet. Use individualized CKD nutrition, sodium reduction, healthy weight, smoking avoidance and specialist hydration guidance.","warning")}
      ${routeLinks([["cystic-lab","Open cystic comparator"],["sources","Open KDIGO and NIDDK sources"]])}`},

    arpkd:{title:"Autosomal Recessive Polycystic Kidney Disease",kicker:"Cystic disease · ARPKD",summary:"ARPKD commonly involves both kidneys and the liver, with severity ranging from neonatal respiratory compromise to later childhood hypertension and portal-hypertension disease.",meta:["PKHD1","Kidney-liver disease","Paediatric multidisciplinary care"],body:()=>`
      ${section("Problem-oriented care",table(["Problem","Management principle"],[
        ["Respiratory compromise","Neonatal intensive care; very enlarged kidneys may rarely require nephrectomy to permit ventilation"],
        ["Hypertension and CKD","Paediatric nephrology care, antihypertensive treatment, nutrition and growth support, and renal replacement therapy when needed"],
        ["Congenital hepatic fibrosis","Monitor portal hypertension, splenomegaly, varices and cholangitis with hepatology input"],
        ["Family planning","Genetic counselling, recurrence-risk discussion and reproductive options"]
      ]))}
      ${section("ADPKD versus ARPKD",table(["Feature","ADPKD","ARPKD"],[
        ["Inheritance","Autosomal dominant","Autosomal recessive"],
        ["Typical recognition","Often adulthood, though childhood disease occurs","Antenatal, neonatal or childhood"],
        ["Kidney pattern","Progressive bilateral cystic enlargement","Large echogenic kidneys and collecting-duct disease"],
        ["Key extra-renal pattern","Liver cysts and selected vascular/valvular risks","Congenital hepatic fibrosis and portal hypertension"]
      ]))}`},

    "simple-cyst":{title:"Simple Renal Cyst",kicker:"Cystic disease · focal lesion",summary:"A typical simple cyst is thin-walled and anechoic without septa, nodules, calcification or enhancement; morphology and clinical context determine follow-up.",meta:["Bosniak I pattern","Observe typical cyst","Complex features matter"],body:()=>`
      ${section("Management by presentation",table(["Situation","Approach"],[
        ["Typical asymptomatic simple cyst","Observation with ultrasound and clinical follow-up appropriate to age and context"],
        ["Pain, infection, hemorrhage, obstruction or rapid growth","Reassess imaging and consider intervention after excluding a complex cystic lesion"],
        ["Complex features","Use appropriate contrast imaging and specialist referral; oncologic risk depends on morphology"],
        ["Selected intervention","Aspiration with sclerotherapy or laparoscopic/robotic decortication; aspiration alone has a high recurrence rate"]
      ]))}
      ${callout("Childhood caution","An apparently simple cyst in a child deserves context and follow-up because inherited or syndromic cystic disease may initially be subtle.","warning")}`},

    "ectopic-kidney":{title:"Ectopic Kidney",kicker:"Position and ascent · ectopia",summary:"A pelvic ectopic kidney results from arrested ascent and often has malrotation, a short ureter and variable low-origin vessels.",meta:["Pelvic most common","Short ureter","Variable vessels"],body:()=>`
      ${section("Anatomy and consequences",table(["Finding","Meaning"],[
        ["Pelvic or iliac position","Normal ascent was arrested"],
        ["Short ureter","Supports true ectopia rather than acquired descent"],
        ["Malrotation and variable arterial supply","Important when intervention or vascular mapping is planned"],
        ["Potential complications","UTI, stones, reflux and PUJ obstruction; many patients remain asymptomatic"]
      ]))}
      ${section("Modern investigation and treatment",cards([
        {icon:"US",title:"First-line imaging",body:"<p>Ultrasound identifies position, hydronephrosis and the opposite kidney.</p>"},
        {icon:"MR",title:"Selected detailed imaging",body:"<p>CT, MRI/MR urography or nuclear renography answer specific anatomical or functional questions.</p>"},
        {icon:"✓",title:"Treat complications",body:"<p>Do not move or remove an asymptomatic functioning ectopic kidney merely because of its position.</p>"}
      ]))}`},

    nephroptosis:{title:"Nephroptosis",kicker:"Position · mobile kidney",summary:"Nephroptosis is excessive downward renal mobility when upright. It is usually not a congenital malformation and often represents an incidental historical diagnosis.",meta:["Positional descent","Often incidental","Selective nephropexy"],body:()=>`
      ${section("Diagnostic discipline",numbered([
        "Confirm that symptoms reproducibly correlate with positional descent.",
        "Exclude more common causes of pain, hematuria, obstruction or a mobile abdominal mass.",
        "Look for objective positional obstruction or functional disturbance before considering surgery."
      ]))}
      ${callout("Modern management","Most patients need reassurance or treatment of another identified cause. Nephropexy is reserved for carefully selected symptomatic patients with objective positional dysfunction.","success")}
      ${routeLinks([["legacy-corrections","Why older IVP-centered teaching is outdated"]])}`},

    "horseshoe-kidney":{title:"Horseshoe Kidney",kicker:"Fusion anomaly",summary:"Horseshoe kidney usually involves fusion of the lower poles, arrested ascent near the inferior mesenteric artery, malrotation and variable vessels.",meta:["Lower-pole fusion","IMA arrests ascent","Treat complications"],body:()=>`
      ${section("Classic anatomy",table(["Feature","Exam significance"],[
        ["Fused lower poles","The isthmus commonly lies anterior to the great vessels"],
        ["Lower poles point medially","Classic imaging clue; normal kidneys usually have upper poles closer to the midline"],
        ["Ureters cross anterior to the isthmus","May contribute to impaired drainage but does not prove obstruction"],
        ["Variable arterial supply","Essential preoperative information"]
      ]))}
      ${section("Complications and care",cards([
        {icon:"↘",title:"Drainage",body:"<p>PUJ obstruction and reflux can occur.</p>"},
        {icon:"◆",title:"Stones and infection",body:"<p>Stasis and abnormal anatomy increase risk in some patients.</p>"},
        {icon:"✚",title:"Trauma and surgery",body:"<p>Anterior isthmus and unusual vessels change operative planning.</p>"},
        {icon:"✓",title:"Management",body:"<p>Observe when asymptomatic; treat the specific complication. Routine isthmusectomy is not indicated.</p>"}
      ]))}`},

    "bifid-pelvis":{title:"Bifid Pelvis",kicker:"Collecting-system branching",summary:"A bifid pelvis is partial duplication of the collecting system and is frequently an incidental anatomical variant.",meta:["Partial duplication","Often incidental","Treat consequences"],body:()=>`
      ${section("What it means",cards([
        {icon:"Y",title:"Partial duplication",body:"<p>Two collecting branches unite before forming a single ureter.</p>"},
        {icon:"0",title:"No automatic disease",body:"<p>The variant alone does not require treatment.</p>"},
        {icon:"!",title:"Associated problems",body:"<p>Reflux, obstruction, UTI or stones may coexist and are managed on their own merits.</p>"}
      ]))}
      ${routeLinks([["duplex-system","Compare complete duplication"],["puj-obstruction","Review obstruction"]])}`},

    "puj-obstruction":{title:"Pelviureteric Junction Obstruction",kicker:"Upper-tract drainage",summary:"PUJ obstruction is impaired flow from the renal pelvis to the proximal ureter with potential renal damage; decisions rely on symptoms, serial anatomy, drainage and differential function.",meta:["Neonatal hydronephrosis","MAG3 selective","Anderson-Hynes"],body:()=>`
      ${section("Observation versus surgery",table(["Observation is reasonable when","Surgery is considered when"],[
        ["Child is asymptomatic","Recurrent flank pain or febrile UTI"],
        ["Dilatation is stable or improving","Increasing dilatation or high-grade hydronephrosis"],
        ["Parenchyma is preserved","Poor drainage on standardized diuretic renography"],
        ["Differential function is stable","Impaired split function, commonly below 40%, or a meaningful fall on serial studies"]
      ]))}
      ${section("Investigation logic",flow([
        {title:"Serial ultrasound",body:"Standardize technique and compare pelvis, calyces and parenchyma over time."},
        {title:"Clinical context",body:"Symptoms, febrile UTI, solitary kidney and bilateral disease change urgency."},
        {title:"MAG3 renography",body:"Used selectively for drainage and differential function."},
        {title:"Decision",body:"Operate for clinically significant obstruction—not for one isolated ultrasound number."},
        {title:"Reference operation",body:"Anderson-Hynes dismembered pyeloplasty via open, laparoscopic or robotic approach."}
      ]))}
      ${callout("Terminology correction","The accepted name is Anderson-Hynes dismembered pyeloplasty—not “Androson-Hyne's operation.”","danger")}
      ${routeLinks([["hydronephrosis-lab","Practice triage reasoning"],["imaging-pathway","Review postnatal imaging"]])}`},

    "duplex-system":{title:"Duplex Collecting System",kicker:"Ureteric duplication",summary:"Duplication may be incomplete or complete. The Weigert-Meyer relationship links the upper moiety to ectopia/ureterocele and the lower moiety to reflux.",meta:["Incomplete or complete","Upper ectopia","Lower reflux"],body:()=>`
      ${section("Types",table(["Type","Anatomy","Typical significance"],[
        ["Incomplete duplication","Bifid ureters join before entering the bladder","Often incidental; complications depend on obstruction, reflux, infection or stones"],
        ["Complete duplication","Two ureters enter separately","Upper-pole ureter tends to insert inferomedially and may be ectopic or form a ureterocele; lower-pole ureter more often refluxes"]
      ]))}
      ${callout("Memory rule","Upper moiety: ectopia or ureterocele. Lower moiety: reflux. This is a tendency, not an absolute law.","success")}
      ${section("Questions that drive management",bullets([
        "How much function remains in each moiety?",
        "Is there reflux, obstruction, bladder-neck effect or recurrent febrile UTI?",
        "Is the child septic or obstructed and in need of urgent drainage?",
        "Would reconstruction preserve functioning tissue, or is a non-functioning moiety causing harm?"
      ]))}
      ${routeLinks([["ectopic-ureter","Ectopic ureter"],["ureterocele-megaureter","Ureterocele and megaureter"]])}`},

    "ectopic-ureter":{title:"Ectopic Ureter",kicker:"Abnormal ureteric termination",summary:"An ectopic ureter opens outside the normal bladder trigone. The relationship to the external sphincter explains the classic sex-specific presentations.",meta:["Continuous dribbling clue","Sex-specific insertion","Often duplex"],body:()=>`
      ${section("Girls versus boys",table(["Feature","Girls","Boys"],[
        ["Sphincter relationship","May insert below the external sphincter","Ectopic insertion is generally proximal to the external sphincter"],
        ["Classic clue","Continuous urinary dribbling despite otherwise normal voiding","Continuous incontinence is uncommon"],
        ["Other presentations","Vaginal discharge, pyuria or recurrent UTI","Recurrent epididymitis or infection; seminal-tract insertion may occur"]
      ]))}
      ${section("Evaluation",flow([
        {title:"Ultrasound",body:"Look for duplex anatomy, upper-moiety hydronephrosis and bladder findings."},
        {title:"Function",body:"DMSA or MAG3 assesses moiety function and drainage when indicated."},
        {title:"Reflux/outlet",body:"VCUG is selective when reflux or outlet obstruction is suspected."},
        {title:"Complex anatomy",body:"MRI/MR urography can localize an ectopic ureter when ultrasound and nuclear studies are insufficient."}
      ]))}
      ${callout("Classic examination clue","A girl who voids normally but remains continuously wet should be evaluated for an ectopic ureter.","warning")}
      ${routeLinks([["clue-decoder","Try the clue decoder"]])}`},

    "ureterocele-megaureter":{title:"Ureterocele, Megaureter, Atresia and Hypoplasia",kicker:"Distal ureteric anomalies",summary:"Management depends on infection, obstruction, reflux, bladder-neck effect and the function of the renal moiety—not simply the size of the ureter.",meta:["Urgent infected obstruction","Moiety function","Often observe infants"],body:()=>`
      ${section("Compare the anomalies",table(["Anomaly","Presentation","Management principle"],[
        ["Ureterocele","Cystic dilation of the intravesical distal ureter, often an upper moiety; may cause obstruction, reflux, UTI, retention or sepsis","Assess moiety function, reflux, obstruction and bladder-neck effect; infected obstructive cases need urgent drainage"],
        ["Primary megaureter","Dilated ureter due to distal functional obstruction, reflux, or non-obstructed/non-refluxing dilation","Observe many infants; operate for symptoms, recurrent infection, worsening dilation or functional deterioration"],
        ["Ureteric atresia or severe hypoplasia","Often associated with a non-functioning or dysplastic kidney","Define anatomy and function; treatment depends on the functioning unit and complications"]
      ]))}
      ${callout("Do not reduce the problem to diameter","A large ureter can be refluxing, obstructed or neither. Function, infection and longitudinal change determine intervention.","warning")}`},

    "urachal-remnants":{title:"Urachal Remnants",kicker:"Urachus and umbilicus",summary:"Failure of urachal obliteration can create a patent urachus, sinus, cyst or vesicourachal diverticulum. Urine leaking from the umbilicus is the classic clue to patency.",meta:["Umbilical urine leak","Conservative infants","Selective excision"],body:()=>`
      ${section("Types and clues",table(["Remnant","Typical communication","Possible presentation"],[
        ["Patent urachus","Bladder to umbilicus remains open","Urine leaking from the umbilicus"],
        ["Urachal sinus","Umbilical end remains open","Umbilical discharge or local infection"],
        ["Urachal cyst","Central segment persists","Midline infra-umbilical infection or incidental cyst"],
        ["Vesicourachal diverticulum","Bladder end persists","Often incidental; may contribute to infection or stasis"]
      ]))}
      ${section("Modern approach",table(["Presentation","Approach"],[
        ["Asymptomatic incidental remnant","Conservative management is appropriate"],
        ["Young infant with mild discharge or inflammation","Observation and/or antibiotics may permit spontaneous resolution"],
        ["Persistent symptomatic remnant","Elective excision after active infection is controlled"],
        ["Cancer concern","Childhood urachal cancer has not been demonstrated; prophylactic excision of every asymptomatic remnant is not justified"]
      ]))}`},

    "bladder-exstrophy":{title:"Bladder Exstrophy-Epispadias Complex",kicker:"Bladder and genital reconstruction",summary:"Classic exstrophy exposes bladder mucosa through a lower abdominal-wall defect and is associated with pubic diastasis, epispadias, reflux and lifelong continence and reproductive issues.",meta:["Protect at birth","Specialist center","Lifelong follow-up"],body:()=>`
      ${section("Immediate newborn priorities",numbered([
        "Cover exposed bladder mucosa with a non-adherent moist barrier.",
        "Avoid trauma, heat loss and contamination.",
        "Refer immediately to a specialized paediatric urology and multidisciplinary centre.",
        "Assess the exstrophy-epispadias spectrum, upper tracts and associated anomalies."
      ]))}
      ${section("Reconstruction and lifelong goals",cards([
        {icon:"1",title:"Secure closure",body:"<p>Close the abdominal wall and bladder while preserving upper-tract function.</p>"},
        {icon:"2",title:"Continence and voiding",body:"<p>Strategy may be staged or complete primary repair depending on anatomy and centre expertise.</p>"},
        {icon:"3",title:"Genital and reproductive care",body:"<p>Reconstruction, sexuality, fertility and psychosocial support continue beyond childhood.</p>"},
        {icon:"∞",title:"Surveillance",body:"<p>Monitor bladder function, kidneys, stones, infection, prolapse and selected malignancy risks throughout life.</p>"}
      ]))}
      ${callout("Legacy diversion warning","Ureterosigmoidostomy and other bowel urinary diversions carry metabolic, infectious and malignancy risks and require lifelong specialist follow-up.","danger")}`},

    "bladder-neck":{title:"Congenital Bladder-Neck Obstruction",kicker:"Lower urinary tract · terminology",summary:"Modern practice separates primary bladder-neck obstruction from posterior urethral valves, dysfunctional voiding, neurogenic bladder, urethral stricture and acquired bladder-neck contracture.",meta:["Do not use one label","Functional testing","Individualized treatment"],body:()=>`
      ${section("Why the old “Marion disease” label is unsafe",callout("Different mechanisms were merged","Older teaching combined congenital bladder-neck obstruction with acquired bilharzial fibrosis. These are distinct conditions with different age groups, mechanisms and management.","danger"))}
      ${section("Evaluation framework",table(["Question","Possible test"],[
        ["What are the voiding symptoms and stream pattern?","History, examination, bladder diary and uroflow"],
        ["Is emptying incomplete?","Post-void residual and ultrasound"],
        ["Is there anatomical outlet obstruction?","Selective endoscopy and imaging"],
        ["Is the problem functional or neurogenic?","Selected urodynamics and neurological assessment"]
      ]))}`},

    phimosis:{title:"Phimosis and Paraphimosis",kicker:"Penile skin · common exam traps",summary:"Physiological non-retractability is common and should not be forcibly retracted; symptomatic pathological phimosis is treated first with topical corticosteroid, while paraphimosis is urgent.",meta:["Avoid forced retraction","Topical steroid first-line","Paraphimosis emergency"],body:()=>`
      ${section("Compare the conditions",table(["Condition","Definition and significance","Management"],[
        ["Physiological non-retractability","Normal in many boys before puberty; adhesions and asymptomatic ballooning can be physiological","Hygiene guidance and observation; never forcibly retract"],
        ["Pathological phimosis","Scarred, symptomatic narrowing; consider balanitis xerotica obliterans","Topical corticosteroid first-line; preputioplasty or circumcision for refractory disease or BXO"],
        ["Paraphimosis","Retracted tight foreskin trapped behind the glans with edema and ischemia risk","Urgent compression and manual reduction; dorsal slit or surgery if reduction fails"]
      ]))}
      ${callout("Do not circumcise before reconstructive assessment","Hypospadias, epispadias, congenital curvature, buried penis and related anomalies may require foreskin for reconstruction.","warning")}
      ${routeLinks([["hypospadias","Hypospadias"],["epispadias","Epispadias"]])}`},

    epispadias:{title:"Epispadias",kicker:"Urethral anomaly · dorsal opening",summary:"Epispadias is a dorsally open urethra and commonly belongs to the bladder exstrophy-epispadias spectrum; continence depends on bladder-neck and sphincter anatomy.",meta:["Dorsal urethra","Exstrophy spectrum","Specialized reconstruction"],body:()=>`
      ${section("Clinical profile",table(["Feature","Meaning"],[
        ["Meatal position","Ranges from glanular to penopubic involvement"],
        ["Continence","Depends on bladder neck and sphincter, not only where the meatus is located"],
        ["Associated anatomy","Look for bladder exstrophy, pubic diastasis and pelvic-floor abnormalities"],
        ["Management","Specialized reconstructive planning with long-term urinary, sexual and psychosocial follow-up"]
      ]))}
      ${routeLinks([["bladder-exstrophy","Exstrophy complex"]])}`},

    hypospadias:{title:"Hypospadias",kicker:"Urethral anomaly · ventral opening",summary:"Hypospadias combines ventral meatal displacement with a dorsal hooded foreskin and variable curvature; severity is more than meatal position alone.",meta:["Do not circumcise","Repair 6–18 months","Assess curvature and testes"],body:()=>`
      ${section("Complete assessment",table(["Assessment point","Why it matters"],[
        ["Meatal site and stenosis","Predicts spraying or obstruction and helps plan reconstruction"],
        ["Ventral curvature","Curvature around 30° or more usually warrants correction; definitive assessment occurs after degloving during surgery"],
        ["Glans, urethral plate and penile size","Influence reconstructive technique and complication risk"],
        ["Testes and genital appearance","Proximal hypospadias with bilateral undescended testes requires prompt evaluation for a difference/disorder of sex development"],
        ["Imaging","Routine urinary tract imaging is not recommended for isolated hypospadias without syndromic or urinary clues"]
      ]))}
      ${section("Timing, goals and follow-up",cards([
        {icon:"6–18",title:"Usual repair window",body:"<p>Primary repair is commonly performed between 6 and 18 months.</p>"},
        {icon:"↗",title:"Functional goals",body:"<p>Correct curvature, create an adequate urethra and glanular meatus, and support a straight urinary stream and future sexual function.</p>"},
        {icon:"∞",title:"Long-term review",body:"<p>Monitor fistula, stenosis, stricture, voiding dysfunction, recurrent curvature, ejaculation, sexual function and satisfaction.</p>"}
      ]))}
      ${callout("Fertility correction","Hypospadias does not automatically cause sterility. Distal disease often has normal fertility; severe proximal disease, cryptorchidism, persistent curvature or multiple operations may reduce paternity.","success")}`},

    "antenatal-assessment":{title:"Antenatal and Newborn Assessment",kicker:"Diagnostic pathway · first steps",summary:"Antenatal findings require structured postnatal confirmation, with earlier imaging for bilateral/severe disease, solitary kidney, oligohydramnios or clinical instability.",meta:["UTD context","Timing matters","Escalate severe disease"],body:()=>`
      ${section("Antenatal ultrasound questions",table(["Domain","Questions"],[
        ["Kidneys","Laterality, size, echogenicity, cysts, parenchyma and associated anomalies"],
        ["Collecting system","Pelvic/calyceal dilatation, ureter visibility and bladder filling/emptying"],
        ["Fetal context","Sex, amniotic fluid, growth and extra-urinary anomalies"],
        ["Risk","Bilateral disease, solitary kidney, severe dilation and oligohydramnios increase urgency"]
      ]))}
      ${section("Postnatal timing",cards([
        {icon:"48h",title:"Many stable cases",body:"<p>Ultrasound is often performed after about 48 hours because early neonatal dehydration can underestimate dilatation.</p>"},
        {icon:"NOW",title:"Image immediately",body:"<p>Bilateral or severe disease, solitary kidney, oligohydramnios, anuria, palpable bladder or instability require earlier assessment.</p>"},
        {icon:"LAB",title:"Laboratory assessment",body:"<p>Check creatinine/electrolytes when bilateral disease, dysplasia, obstruction, oliguria, infection or poor growth is suspected.</p>"}
      ]))}`},

    "imaging-pathway":{title:"Imaging Pathway",kicker:"Diagnostic reasoning · choose the question",summary:"Ultrasound is usually first-line, while MAG3, DMSA, VCUG and MR urography answer different anatomical and functional questions.",meta:["US first","Function vs reflux","Selective advanced imaging"],body:()=>`
      ${section("Match the test to the question",table(["Test","Best use","Common limitation"],[
        ["Ultrasound","Kidney presence, size, parenchyma, cysts, dilatation, ureters, bladder and serial change","Cannot by itself prove functional obstruction"],
        ["MAG3 diuretic renography","Drainage and differential renal function","Results depend on technique, hydration, renal function and interpretation"],
        ["DMSA","Cortical function and selected scarring questions","Not a drainage test"],
        ["VCUG","Reflux and suspected bladder/urethral outlet abnormalities","Invasive; not automatic for every mild unilateral hydronephrosis"],
        ["MRI / MR urography","Complex duplex or ectopic anatomy and radiation avoidance","Availability, motion/sedation and interpretation"],
        ["CT / CT angiography","Selected anatomy, stones or vascular mapping","Ionizing radiation; use only when it answers a relevant question"]
      ]))}
      ${assessmentCaution()}`},

    surveillance:{title:"Long-Term Surveillance",kicker:"Follow-up · protect function",summary:"Follow-up targets the predictable consequences of each anomaly rather than repeating every test in every child.",meta:["Blood pressure","UTI and drainage","Transition care"],body:()=>`
      ${section("Surveillance by risk domain",table(["Domain","Monitor"],[
        ["Dysplasia, solitary kidney or inherited cystic disease","Blood pressure, growth, urinalysis/proteinuria and kidney function"],
        ["Obstructive or refluxing system","Febrile UTI, stones, hydronephrosis, symptoms and differential function"],
        ["Lower-tract/genital reconstruction","Continence, uroflow, residual urine, sexual development, fertility and psychosocial outcomes"],
        ["Genetic risk","Offer counselling when bilateral disease, syndromic features, family history, early CKD or inherited cystic disease is suspected"],
        ["Lifelong conditions","Plan formal transition from paediatric to adult nephrology/urology"]
      ]))}
      ${callout("Follow the patient, not just the image","Anatomy can remain stable while hypertension, proteinuria, infection, voiding dysfunction or psychosocial burden emerges later.","warning")}`},

    "red-flags":{title:"Red Flags Requiring Prompt Specialist Assessment",kicker:"Safety · escalation",summary:"These patterns can threaten renal function, cause sepsis, indicate severe developmental disease or require immediate tissue protection.",meta:["Obstruction + infection","Bilateral/solitary kidney","Exposed bladder"],body:()=>`
      ${section("Urgent patterns",cards([
        {icon:"!!",title:"Upper-tract threat",body:"<p>Bilateral severe dilatation, oligohydramnios, rising creatinine, anuria or obstruction in a solitary kidney.</p>"},
        {icon:"☣",title:"Infected obstruction",body:"<p>Sepsis or febrile UTI with an obstructed system or ureterocele requires urgent drainage and antimicrobial care.</p>"},
        {icon:"▣",title:"Lower-tract obstruction",body:"<p>Palpable bladder, poor stream, retention or suspected congenital outlet obstruction.</p>"},
        {icon:"◉",title:"Genital/external anomaly",body:"<p>Ambiguous genitalia, bladder exstrophy, severe proximal hypospadias with bilateral undescended testes, or ischemic paraphimosis.</p>"}
      ]))}
      ${section("Classic diagnostic red flags",bullets([
        "Continuous urinary dribbling in a girl despite normal voluntary voiding: think ectopic ureter.",
        "Urine leaking from the umbilicus: think patent urachus.",
        "Exposed bladder mucosa at birth: protect with a moist non-adherent barrier and refer immediately.",
        "Newborn with severe bilateral urinary tract dilation and reduced amniotic fluid: evaluate kidney and lung consequences urgently."
      ]))}`},

    "legacy-corrections":{title:"Corrections to Legacy Teaching",kicker:"Evidence update · avoid unsafe simplification",summary:"Several older statements about malignancy, routine surgery, imaging and embryology are inaccurate or overly absolute.",meta:["Current practice","Obsolete tests","Safer wording"],body:()=>`
      ${section("Legacy versus current interpretation",table(["Legacy statement","Current interpretation"],[
        ["MCDK is malignant and should be removed","Most typical unilateral MCDKs are observed; assess the contralateral kidney and reserve nephrectomy for selected indications"],
        ["PKD results from failed nephron-collecting-tubule fusion","ADPKD and ARPKD are inherited ciliopathies, commonly involving PKD1/PKD2 and PKHD1"],
        ["Every ADPKD patient needs excess water and low protein","Use individualized CKD nutrition, blood-pressure control and risk-based therapy"],
        ["Simple cyst fluid should routinely be replaced with 95% alcohol and sent for malignant cells","Observe typical simple cysts; complex morphology—not the mere presence of fluid—drives oncological evaluation"],
        ["IVP and aortography are core tests for ectopic/mobile kidney","Ultrasound, CT/MRI, MR urography and nuclear renography are selected according to the clinical question"],
        ["Horseshoe kidney commonly needs isthmusectomy","Observe if asymptomatic and treat specific complications"],
        ["Every patent urachus/remnant is excised","Observe asymptomatic remnants; young infants may resolve conservatively; remove persistent symptomatic remnants"],
        ["Phimosis is a fixed congenital pinhole abnormality","Non-retractability is often physiological; avoid forced retraction and use topical corticosteroid first-line for symptomatic pathological phimosis"],
        ["Severe hypospadias automatically causes sterility","Usual repair age is 6–18 months; fertility is often preserved, although severe disease and associated factors can impair outcomes"]
      ]))}`},

    "revision-matrix":{title:"High-Yield Revision Matrix",kicker:"Exam review · one page",summary:"Use this matrix to retrieve the defining clue, important complication and management principle for each major anomaly.",meta:["One-minute recall","Exam traps","Connected review"],body:()=>`
      ${section("Rapid comparison",table(["Condition","Defining clue","Core management principle"],[
        ["Unilateral agenesis","Solitary kidney with compensatory hypertrophy","Evaluate the remaining kidney and follow renal risk"],
        ["MCDK","Non-functioning multicystic dysplastic kidney","Usually conservative; contralateral kidney matters most"],
        ["ADPKD","Dominant bilateral cystic disease","Risk-stratified CKD and extrarenal care"],
        ["ARPKD","Childhood kidney-liver disease","Paediatric renal, respiratory and hepatology care"],
        ["Pelvic kidney","Short ureter and low variable vessels","Treat complications, not position"],
        ["Horseshoe kidney","Fused lower poles; malrotation","Observe if asymptomatic; map vessels before surgery"],
        ["PUJ obstruction","Hydronephrosis plus impaired drainage/function or symptoms","Serial studies; Anderson-Hynes pyeloplasty when indicated"],
        ["Duplex system","Upper ectopia/ureterocele; lower reflux","Assess moiety function, reflux, obstruction and infection"],
        ["Ectopic ureter","Continuous dribbling in a girl who voids normally","Define anatomy and function, then reconstruct selectively"],
        ["Patent urachus","Urine from umbilicus","Conservative care in selected infants; excise persistent symptomatic remnant"],
        ["Bladder exstrophy","Exposed bladder mucosa","Protect, refer and reconstruct in a specialist centre"],
        ["Paraphimosis","Trapped retracted foreskin with edema","Urgent reduction"],
        ["Hypospadias","Ventral meatus, hooded foreskin, curvature","Do not circumcise; repair commonly at 6–18 months"]
      ]))}
      ${callout("Final memory line","One kidney? Protect it. Dilated system? Follow function. Continuous dribble? Think ectopic ureter. Exposed bladder? Protect and refer. Hypospadias? Do not circumcise.","success")}`},

    "anomaly-map-lab":{title:"Anomaly Map Lab",kicker:"Interactive reasoning",summary:"Choose a developmental process to generate the linked anomalies, core clinical question, useful tests and red flags.",meta:["Developmental classification","Question-first testing","Risk prompts"],body:()=>`
      ${section("Map a developmental error",`<div id="anomaly-map-tool" class="tool-shell interactive-only"><div class="tool-grid"><label class="field"><span>Developmental process</span><select id="anomaly-process">${anomalyProfiles.map(x=>`<option value="${x.id}">${x.name}</option>`).join("")}</select></label><label class="field"><span>Display focus</span><select id="anomaly-focus"><option value="overview">Overview</option><option value="tests">Investigation logic</option><option value="risk">Red flags and complications</option></select></label></div><div id="anomaly-map-output" class="tool-output" aria-live="polite"></div></div><noscript><p>This lab requires JavaScript; the classification table remains available in the Foundations modules.</p></noscript>`,"Change the selections, predict the answer, then compare with the generated explanation.")}`},

    "clue-decoder":{title:"Clinical Clue Decoder",kicker:"Interactive reasoning",summary:"Enter a presentation pattern and let the decoder rank compatible congenital urinary anomalies with an explanation and next test question.",meta:["Pattern matching","Ranked differential","Teaching score"],body:()=>`
      ${section("Decode a presentation",`<div id="clue-tool" class="tool-shell interactive-only"><div class="tool-grid"><label class="field"><span>Age/context</span><select id="clue-age"><option value="antenatal">Antenatal/newborn</option><option value="girl">Girl with wetting</option><option value="boy">Boy with infection/epididymitis</option><option value="umbilicus">Umbilical discharge</option><option value="genital">Penile/genital anomaly</option></select></label><label class="field"><span>Dominant clue</span><select id="clue-sign"><option value="dilation">Urinary tract dilation</option><option value="continuous">Continuous dribbling despite normal voiding</option><option value="urine-umbilicus">Clear urine from umbilicus</option><option value="exposed">Exposed bladder mucosa</option><option value="hooded">Ventral meatus with hooded foreskin</option><option value="epididymitis">Recurrent epididymitis</option></select></label><label class="field"><span>Complicating feature</span><select id="clue-complication"><option value="none">None / stable</option><option value="uti">Febrile UTI</option><option value="sepsis">Sepsis or obstruction</option><option value="solitary">Solitary kidney / bilateral disease</option></select></label></div><div id="clue-output" class="tool-output" aria-live="polite"></div></div>`,"The match score is educational—not a diagnostic probability.")}`},

    "hydronephrosis-lab":{title:"Hydronephrosis Triage Lab",kicker:"Interactive reasoning",summary:"Practise deciding when postnatal urinary tract dilatation can follow a standardized pathway and when urgent specialist escalation is needed.",meta:["Risk stratification","Serial imaging","Function-focused"],body:()=>`
      ${section("Build the risk profile",`<div id="hydro-tool" class="tool-shell interactive-only"><div class="tool-grid"><label class="field"><span>Laterality</span><select id="hydro-laterality"><option value="unilateral">Unilateral, two kidneys</option><option value="bilateral">Bilateral</option><option value="solitary">Only functioning kidney</option></select></label><label class="field"><span>Clinical state</span><select id="hydro-state"><option value="stable">Well and asymptomatic</option><option value="pain-uti">Pain or febrile UTI</option><option value="unstable">Oliguria, anuria, sepsis or instability</option></select></label><label class="field"><span>Serial trend</span><select id="hydro-trend"><option value="improving">Improving</option><option value="stable">Stable</option><option value="worse">Increasing dilatation / thinning</option></select></label><label class="field"><span>Differential function</span><select id="hydro-function"><option value="preserved">Preserved and stable</option><option value="under40">Impaired, around &lt;40%</option><option value="falling">Falling on serial studies</option><option value="unknown">Not yet measured</option></select></label></div><div id="hydro-output" class="tool-output" aria-live="polite"></div></div>`,"This teaching lab demonstrates principles; real management requires standardized imaging and paediatric urology/nephrology review.")}`},

    "cystic-lab":{title:"Cystic Disorder Comparator",kicker:"Interactive reasoning",summary:"Compare MCDK, ADPKD, ARPKD and a simple renal cyst by morphology, inheritance, extra-renal features and management.",meta:["Four-way comparison","Avoid mechanism confusion","Management principles"],body:()=>`
      ${section("Select a cystic pattern",`<div id="cystic-tool" class="tool-shell interactive-only"><div class="tool-grid"><label class="field"><span>Condition</span><select id="cystic-condition">${cysticProfiles.map(x=>`<option value="${x.id}">${x.name}</option>`).join("")}</select></label><label class="field"><span>Focus</span><select id="cystic-focus"><option value="profile">Whole profile</option><option value="inheritance">Inheritance and mechanism</option><option value="management">Management and follow-up</option></select></label></div><div id="cystic-output" class="tool-output" aria-live="polite"></div></div>`)}
      ${routeLinks([["mcdk","MCDK"],["adpkd","ADPKD"],["arpkd","ARPKD"],["simple-cyst","Simple cyst"]])}`},

    "clinical-cases":{title:"Clinical Cases",kicker:"Active diagnostic reasoning",summary:"Work through 12 congenital urinary tract cases with staged diagnosis, reasoning, next-step framework and exam pearl.",meta:["12 cases","Staged reveals","Bedside-to-imaging"],body:()=>`
      ${section("Case navigator",`<div id="case-lab" class="case-shell interactive-only"><div class="case-list" id="case-list"></div><div class="case-card" id="case-card" aria-live="polite"></div></div>`,"Commit to a diagnosis before opening each reveal.")}`},

    flashcards:{title:"Flashcards",kicker:"Active recall",summary:"Use 60 sectioned flashcards with category filtering, shuffle, keyboard flipping and local know/review tracking.",meta:["60 cards","Progress saved locally","Sectioned deck"],body:()=>`
      ${section("Sectioned flashcard deck",`<div id="flashcard-app" class="interactive-only"><div class="flash-toolbar"><div class="button-row"><label class="field"><span>Category</span><select id="flash-category"></select></label><button class="secondary-button" id="flash-shuffle" type="button">Shuffle</button><button class="secondary-button" id="flash-reset" type="button">Reset ratings</button></div><div><strong id="flash-count"></strong><br><span class="muted small" id="flash-stats"></span></div></div><div id="flash-stage"></div></div>`)}
    `},

    quiz:{title:"Scored Quiz",kicker:"Exam-style revision",summary:"Complete 36 single-best-answer questions with immediate explanations and locally saved score and position.",meta:["36 questions","Immediate feedback","Restart anytime"],body:()=>`
      ${section("Quiz",`<div id="quiz-app" class="interactive-only"><div class="quiz-toolbar"><div><strong id="quiz-progress"></strong><div class="result-meter"><span id="quiz-meter"></span></div></div><div class="button-row"><button class="secondary-button" id="quiz-restart" type="button">Restart quiz</button></div></div><div id="quiz-stage"></div></div>`,"Answer before opening the explanation; use the distractors as differential-diagnosis practice.")}`},

    sources:{title:"Sources, Scope and Original PDF",kicker:"Evidence and provenance",summary:"The website follows the supplied rebuilt chapter and links to the official guidance used to modernize its high-yield teaching points.",meta:["Original PDF included","Official sources","Educational use"],body:()=>`
      ${section("Original supplied chapter",`${callout("Open the source PDF",`<p>The complete 13-page chapter is bundled beside this website. It opens as a normal top-level document—no iframe is used, avoiding local-file origin errors.</p><p><a class="primary-button" href="congenital-urinary-anomalies-source.pdf" target="_blank" rel="noopener">Open original PDF</a></p>`,"success")}`)}
      ${section("Official and consensus references",table(["Source","Coverage"],[
        [`<a href="https://uroweb.org/guidelines/paediatric-urology" target="_blank" rel="noopener">EAU Guidelines on Paediatric Urology, 2026</a>`,"PUJ obstruction, ureterocele/ectopic ureter, phimosis, hypospadias, urachal remnants, fetal and transitional urology"],
        [`<a href="https://uroweb.org/guidelines/paediatric-urology/chapter/dilatation-of-the-upper-urinary-tract-puj-obstruction" target="_blank" rel="noopener">EAU: upper urinary tract dilatation / PUJ obstruction</a>`,"Serial imaging, surgical indications and pyeloplasty"],
        [`<a href="https://uroweb.org/guidelines/paediatric-urology/chapter/ureterocele-and-ectopic-ureter" target="_blank" rel="noopener">EAU: ureterocele and ectopic ureter</a>`,"Moiety function, reflux/obstruction, infected drainage and reconstruction"],
        [`<a href="https://uroweb.org/guidelines/paediatric-urology/chapter/hypospadias" target="_blank" rel="noopener">EAU: hypospadias</a>`,"Assessment, repair age, curvature and long-term follow-up"],
        [`<a href="https://uroweb.org/guidelines/paediatric-urology/chapter/phimosis-and-other-abnormalities-of-the-penile-skin" target="_blank" rel="noopener">EAU: phimosis and penile skin</a>`,"Physiological non-retractability, topical steroids and paraphimosis"],
        [`<a href="https://kdigo.org/guidelines/autosomal-dominant-polycystic-kidney-disease-adpkd/" target="_blank" rel="noopener">KDIGO 2025 ADPKD Guideline</a>`,"Diagnosis, prognostication, management, extrarenal disease and tolvaptan"],
        [`<a href="https://www.niddk.nih.gov/health-information/kidney-disease/polycystic-kidney-disease" target="_blank" rel="noopener">NIDDK: Polycystic Kidney Disease</a>`,"Patient-level overview of ADPKD and ARPKD"],
        [`<a href="https://www.erknet.org/guidelines-pathways/kidney-malformations-ciliopathies/kidney-dysplasis" target="_blank" rel="noopener">ERKNet kidney dysplasia guidance</a>`,"Consensus framework for non-obstructive kidney dysplasia"]
      ]))}
      ${callout("Educational scope","This site is a study aid, not a substitute for specialist assessment. Management varies with age, anatomy, kidney function, infection, local expertise and family preferences.","warning")}`}
  };

  const cases = [
    {title:"Continuous wetting with normal voids",tag:"Ectopic ureter",stem:"A 6-year-old girl has always been damp but passes normal voluntary voids. She has no urgency and the bladder empties normally.",clues:["Continuous dribbling","Normal voiding episodes","Female child"],question:"What congenital anomaly best explains the pattern, and what anatomy should imaging define?",diagnosis:"Ectopic ureter inserting below the external sphincter, commonly draining an upper moiety in a duplex system.",reasoning:"A sphincter-bypassing ectopic insertion causes continuous leakage while the normally connected bladder still fills and empties normally.",action:"Ultrasound for duplex anatomy and hydronephrosis; assess moiety function and reflux/obstruction; use MR urography when localization remains uncertain.",pearl:"Continuous wetting plus normal voluntary voiding is the classic ectopic-ureter clue in girls."},
    {title:"Urine from the umbilicus",tag:"Urachal remnant",stem:"A newborn has clear fluid repeatedly leaking from the umbilicus. The fluid increases when the bladder is full.",clues:["Clear umbilical fluid","Newborn","Bladder-related increase"],question:"Identify the anomaly and state the defining communication.",diagnosis:"Patent urachus.",reasoning:"The fetal channel between bladder apex and umbilicus has remained open, allowing urine to exit through the umbilicus.",action:"Confirm anatomy and exclude infection/other umbilical causes; manage with paediatric urology, allowing selected young infants a conservative period but excising persistent symptomatic patency after infection control.",pearl:"Urine from the umbilicus strongly suggests a patent urachus."},
    {title:"Antenatal unilateral multicystic kidney",tag:"MCDK",stem:"Antenatal ultrasound shows one kidney replaced by multiple non-communicating cysts. The opposite kidney and bladder appear normal.",clues:["Unilateral","Non-communicating cysts","Contralateral kidney normal"],question:"What is the modern management direction?",diagnosis:"Typical unilateral multicystic dysplastic kidney.",reasoning:"The affected kidney is usually non-functioning and often involutes. Prognosis depends mainly on the opposite kidney and associated CAKUT.",action:"Confirm typical ultrasound appearance, assess the contralateral tract, and follow blood pressure/urine/function according to risk. Do not perform routine nephrectomy.",pearl:"MCDK is usually conservative care—not automatic nephrectomy."},
    {title:"Worsening hydronephrosis with falling function",tag:"PUJ obstruction",stem:"A child with antenatal hydronephrosis develops recurrent flank pain. Serial ultrasound shows increasing pelvic dilatation and MAG3 shows declining split renal function.",clues:["Symptoms","Worsening serial ultrasound","Falling differential function"],question:"What diagnosis and intervention principle are most likely?",diagnosis:"Clinically significant PUJ obstruction.",reasoning:"Symptoms, progressive anatomy and functional decline together support true obstruction rather than stable non-obstructive dilatation.",action:"Specialist surgical assessment for pyeloplasty; Anderson-Hynes dismembered pyeloplasty is the reference operation.",pearl:"Operate for the combined course of symptoms, drainage and function—not for one ultrasound measurement."},
    {title:"Upper moiety ureterocele",tag:"Duplex system",stem:"A febrile infant has a cystic structure at the bladder base and upper-pole hydroureteronephrosis in a duplicated kidney.",clues:["Duplex kidney","Upper moiety","Bladder-base cystic dilation"],question:"What is the lesion and what determines urgency?",diagnosis:"Ureterocele associated with the upper moiety of a duplex system.",reasoning:"Ureteroceles commonly involve the upper-moiety ureter in complete duplication and can obstruct, reflux or affect the bladder neck.",action:"Assess sepsis, obstruction, bladder-neck effect, reflux and moiety function. Infected obstructive cases require urgent drainage.",pearl:"In a duplex system, upper moiety tends toward ureterocele or ectopia; lower moiety tends toward reflux."},
    {title:"Fused lower renal poles",tag:"Horseshoe kidney",stem:"Imaging shows kidneys connected by a midline isthmus. The lower poles point medially and the ureters cross anterior to the isthmus.",clues:["Lower-pole fusion","Medially directed lower poles","Anterior ureters"],question:"What are the key complications and treatment principle?",diagnosis:"Horseshoe kidney.",reasoning:"Fusion arrests ascent near the inferior mesenteric artery and produces malrotation and variable vessels.",action:"Observe if asymptomatic; investigate and treat specific PUJ obstruction, stones, infection or reflux. Map vessels before intervention.",pearl:"Routine isthmusectomy is not indicated."},
    {title:"Large echogenic kidneys and portal hypertension",tag:"ARPKD",stem:"A child has hypertension, enlarged echogenic kidneys, splenomegaly and portal-hypertension features.",clues:["Childhood onset","Bilateral kidney disease","Congenital hepatic fibrosis"],question:"Which inherited cystic disorder is most likely?",diagnosis:"Autosomal recessive polycystic kidney disease.",reasoning:"ARPKD is a kidney-liver disorder, usually related to biallelic PKHD1 variants, with collecting-duct disease and congenital hepatic fibrosis.",action:"Paediatric nephrology and hepatology care, blood-pressure and CKD management, portal-hypertension surveillance and genetic counselling.",pearl:"ARPKD = recessive kidney-liver disease."},
    {title:"Adult with family history and bilateral cysts",tag:"ADPKD",stem:"A 38-year-old with hypertension, hematuria and a parent with kidney failure has bilateral enlarged cystic kidneys and liver cysts.",clues:["Autosomal-dominant family pattern","Bilateral cystic enlargement","Liver cysts"],question:"What modern management domains must be addressed?",diagnosis:"Autosomal dominant polycystic kidney disease.",reasoning:"The combination of family history, bilateral cystic kidneys and extrarenal cysts is typical of ADPKD.",action:"Assess kidney function and progression risk, control blood pressure and cardiovascular risk, counsel about inheritance, manage complications and consider tolvaptan in selected adults at rapid-progression risk.",pearl:"Do not use a fixed aneurysm-screening percentage; screening is individualized."},
    {title:"Ventral meatus and hooded foreskin",tag:"Hypospadias",stem:"A newborn has a ventrally displaced meatus, dorsal hooded foreskin and penile curvature. Both testes are descended.",clues:["Ventral meatus","Dorsal hood","Curvature"],question:"What should be avoided and when is repair usually planned?",diagnosis:"Hypospadias.",reasoning:"Hypospadias severity includes curvature, glans/plate anatomy and meatal site—not position alone.",action:"Do not circumcise before reconstructive assessment. Primary repair is commonly planned at 6–18 months with long-term follow-up.",pearl:"Foreskin may be needed for repair."},
    {title:"Proximal hypospadias with undescended testes",tag:"DSD red flag",stem:"A newborn has proximal hypospadias, bifid scrotum and bilateral non-palpable testes.",clues:["Proximal hypospadias","Bilateral undescended testes","Atypical genital appearance"],question:"What is the immediate diagnostic priority?",diagnosis:"Possible difference/disorder of sex development requiring urgent specialist evaluation.",reasoning:"Proximal hypospadias plus bilateral undescended testes is not an isolated penile anomaly and may reflect a broader developmental/endocrine condition.",action:"Prompt multidisciplinary DSD assessment before irreversible procedures; define anatomy, electrolytes/endocrine status and genetic context as clinically indicated.",pearl:"Do not label this as routine hypospadias or circumcise."},
    {title:"Trapped retracted foreskin",tag:"Paraphimosis",stem:"A boy has severe glans edema after the foreskin was retracted and cannot be returned over the glans.",clues:["Retracted tight ring","Edema","Ischemia risk"],question:"What is the diagnosis and urgency?",diagnosis:"Paraphimosis—an emergency.",reasoning:"The constricting foreskin impairs venous and lymphatic drainage and may progress to arterial compromise.",action:"Urgent compression and manual reduction; dorsal slit or surgery if reduction fails.",pearl:"Paraphimosis is urgent; physiological phimosis is usually observed."},
    {title:"Exposed bladder at birth",tag:"Bladder exstrophy",stem:"A newborn has an open lower abdominal wall with visible moist bladder mucosa and epispadias.",clues:["Exposed bladder mucosa","Lower abdominal defect","Epispadias"],question:"What are the first two actions?",diagnosis:"Classic bladder exstrophy within the exstrophy-epispadias complex.",reasoning:"The lower abdominal wall and anterior bladder failed to close.",action:"Protect the mucosa with a non-adherent moist barrier and refer immediately to a specialized paediatric urology centre.",pearl:"Protect first; reconstructive planning comes after stabilization and specialist assessment."}
  ];

  const flashcards = [
    {tag:"Foundations",q:"What seven-part sequence organizes most congenital urinary anomalies?",a:"Number – structure – position – fusion – drainage – termination – outlet."},
    {tag:"Foundations",q:"What does CAKUT stand for?",a:"Congenital anomalies of the kidney and urinary tract."},
    {tag:"Foundations",q:"Why is one scan rarely enough in CAKUT?",a:"Anatomy must be integrated with symptoms, infection, reflux, drainage, differential function and longitudinal change."},
    {tag:"Foundations",q:"Name four major consequences of severe bilateral CAKUT.",a:"Oligohydramnios, pulmonary hypoplasia, kidney dysfunction/CKD and hypertension; infection or obstruction may also occur."},
    {tag:"Renal formation",q:"What is the main issue in unilateral renal agenesis?",a:"The health of the solitary kidney and associated urinary/genital anomalies."},
    {tag:"Renal formation",q:"What sequence can bilateral renal agenesis cause?",a:"Potter sequence from severe oligohydramnios, including pulmonary hypoplasia."},
    {tag:"Renal formation",q:"How is a supernumerary kidney usually managed?",a:"Treat complications such as obstruction or infection; do not treat the extra anatomy alone."},
    {tag:"MCDK",q:"Define multicystic dysplastic kidney.",a:"A usually non-functioning dysplastic kidney replaced by multiple non-communicating cysts."},
    {tag:"MCDK",q:"Does every MCDK require nephrectomy?",a:"No. Typical uncomplicated unilateral MCDK is usually managed conservatively."},
    {tag:"MCDK",q:"What most strongly determines prognosis in unilateral MCDK?",a:"The contralateral kidney and associated CAKUT."},
    {tag:"Cystic disease",q:"Which genes are most commonly linked to ADPKD?",a:"PKD1 and PKD2."},
    {tag:"Cystic disease",q:"Which gene is commonly linked to ARPKD?",a:"Biallelic PKHD1 variants."},
    {tag:"Cystic disease",q:"What major extra-renal organ is involved in ARPKD?",a:"The liver, through congenital hepatic fibrosis and portal hypertension."},
    {tag:"Cystic disease",q:"When may tolvaptan be considered in ADPKD?",a:"In selected adults at risk of rapid progression after shared decision-making and monitoring."},
    {tag:"Cystic disease",q:"Is intracranial aneurysm screening automatic for every ADPKD patient?",a:"No. It is individualized according to personal/family history and other high-risk contexts."},
    {tag:"Cystic disease",q:"Describe a typical simple renal cyst.",a:"Solitary, thin-walled, anechoic and without septa, calcification, nodules or enhancement."},
    {tag:"Cystic disease",q:"Why is aspiration alone a weak treatment for a symptomatic simple cyst?",a:"It has a high recurrence rate."},
    {tag:"Position & fusion",q:"What is the most common position of an ectopic kidney?",a:"Pelvic."},
    {tag:"Position & fusion",q:"What ureteric clue supports a true pelvic ectopic kidney?",a:"A short ureter."},
    {tag:"Position & fusion",q:"Is nephroptosis usually a congenital renal malformation?",a:"No. It is excessive renal mobility and is often incidental."},
    {tag:"Position & fusion",q:"Which poles usually fuse in a horseshoe kidney?",a:"The lower poles."},
    {tag:"Position & fusion",q:"What vessel commonly arrests horseshoe-kidney ascent?",a:"The inferior mesenteric artery."},
    {tag:"Position & fusion",q:"Do all horseshoe kidneys require isthmusectomy?",a:"No. Observe if asymptomatic and treat specific complications."},
    {tag:"PUJ",q:"Define PUJ obstruction.",a:"Impaired urine flow from the renal pelvis into the proximal ureter with potential renal damage."},
    {tag:"PUJ",q:"Is every antenatal hydronephrosis obstructed?",a:"No. Many cases resolve or remain stable; use serial anatomy and function."},
    {tag:"PUJ",q:"What is the reference operation for confirmed PUJ obstruction?",a:"Anderson-Hynes dismembered pyeloplasty."},
    {tag:"PUJ",q:"Name four factors that may support PUJ surgery.",a:"Symptoms, febrile UTI, increasing dilatation, poor drainage, impaired split function or functional decline."},
    {tag:"Ureter",q:"What is incomplete ureteric duplication?",a:"A bifid ureter that joins before entering the bladder."},
    {tag:"Ureter",q:"In a complete duplex system, what tends to happen to the upper-moiety ureter?",a:"It inserts inferomedially and may be ectopic or associated with a ureterocele."},
    {tag:"Ureter",q:"In a complete duplex system, what tends to happen to the lower-moiety ureter?",a:"It more often refluxes."},
    {tag:"Ureter",q:"Classic clue to ectopic ureter in a girl?",a:"Continuous dribbling despite normal voluntary voiding."},
    {tag:"Ureter",q:"Why is continuous incontinence uncommon in boys with ectopic ureter?",a:"The ectopic insertion is generally proximal to the external sphincter."},
    {tag:"Ureter",q:"What male presentation can an ectopic ureter cause?",a:"Recurrent epididymitis or infection."},
    {tag:"Ureter",q:"What is a ureterocele?",a:"Cystic dilation of the intravesical distal ureter."},
    {tag:"Ureter",q:"When is ureterocele drainage urgent?",a:"When infection/sepsis coexists with obstruction or significant outlet compromise."},
    {tag:"Ureter",q:"Does a dilated ureter always mean obstruction?",a:"No. Megaureter may be obstructed, refluxing, or non-obstructed/non-refluxing."},
    {tag:"Urachus & bladder",q:"What does the urachus become normally?",a:"The median umbilical ligament."},
    {tag:"Urachus & bladder",q:"What does urine leaking from the umbilicus suggest?",a:"Patent urachus."},
    {tag:"Urachus & bladder",q:"Do all asymptomatic urachal remnants require excision?",a:"No. Conservative management is appropriate for incidental asymptomatic remnants."},
    {tag:"Urachus & bladder",q:"First action for bladder exstrophy at birth?",a:"Protect exposed mucosa with a non-adherent moist barrier and refer to a specialist centre."},
    {tag:"Urachus & bladder",q:"Name four long-term domains in bladder exstrophy care.",a:"Renal function, continence/bladder function, genital/sexual/reproductive outcomes and psychosocial support; also stones/infection."},
    {tag:"Urachus & bladder",q:"Why are bowel urinary diversions not a simple alternative?",a:"They carry metabolic, infectious and malignancy risks and require lifelong follow-up."},
    {tag:"Penile anomalies",q:"Is foreskin non-retractability always pathological in boys?",a:"No. It is commonly physiological before puberty."},
    {tag:"Penile anomalies",q:"What should be avoided in physiological phimosis?",a:"Forced retraction."},
    {tag:"Penile anomalies",q:"First-line treatment for symptomatic pathological phimosis?",a:"Topical corticosteroid."},
    {tag:"Penile anomalies",q:"Why is paraphimosis an emergency?",a:"The trapped retracted foreskin can cause edema, ischemia and tissue injury."},
    {tag:"Penile anomalies",q:"Define epispadias.",a:"A dorsally open urethra, often within the bladder exstrophy-epispadias complex."},
    {tag:"Penile anomalies",q:"Define hypospadias.",a:"Ventral displacement of the urethral meatus, usually with a dorsal hooded foreskin and variable ventral curvature."},
    {tag:"Penile anomalies",q:"What should not be done before hypospadias assessment?",a:"Circumcision, because foreskin may be needed for reconstruction."},
    {tag:"Penile anomalies",q:"Usual age for primary hypospadias repair?",a:"6–18 months."},
    {tag:"Penile anomalies",q:"What genital combination requires prompt DSD evaluation?",a:"Proximal hypospadias with bilateral undescended testes or markedly atypical genital appearance."},
    {tag:"Penile anomalies",q:"Does hypospadias automatically cause infertility?",a:"No. Distal disease often has normal fertility; severe proximal disease and associated factors may reduce paternity."},
    {tag:"Assessment",q:"Why is postnatal ultrasound often delayed until after about 48 hours?",a:"Early neonatal dehydration can underestimate urinary tract dilatation."},
    {tag:"Assessment",q:"When should postnatal imaging be immediate rather than delayed?",a:"Bilateral/severe disease, solitary kidney, oligohydramnios, anuria, palpable bladder or clinical instability."},
    {tag:"Assessment",q:"What does MAG3 primarily assess?",a:"Drainage and differential renal function."},
    {tag:"Assessment",q:"What does DMSA primarily assess?",a:"Cortical function and selected renal scarring questions."},
    {tag:"Assessment",q:"When is VCUG used selectively?",a:"With febrile UTI, ureteric/bladder abnormality, suspected outlet obstruction or other reflux-risk patterns."},
    {tag:"Assessment",q:"When is MR urography helpful?",a:"For complex anatomy, ectopic ureter or duplex systems when ultrasound and nuclear studies are insufficient."},
    {tag:"Assessment",q:"Name four CAKUT red flags.",a:"Bilateral severe dilation, rising creatinine/anuria, sepsis with obstruction, solitary-kidney obstruction, exposed bladder or ambiguous genitalia."},
    {tag:"Assessment",q:"What is the final memory line for CAKUT?",a:"One kidney? Protect it. Dilated system? Follow function. Continuous dribble? Think ectopic ureter. Exposed bladder? Protect and refer. Hypospadias? Do not circumcise."}
  ];

  const quiz = [
    {q:"Which sequence best organizes congenital urinary tract anomalies?",options:["Inflammation–stone–tumor–trauma","Number–structure–position–fusion–drainage–termination–outlet","Kidney–liver–heart–lung","Pain–fever–hematuria–retention"],answer:1,explanation:"The developmental framework is number, structure, position, fusion, drainage, termination and outlet."},
    {q:"The most important long-term issue in unilateral renal agenesis is:",options:["Routine nephrectomy","The health of the solitary kidney and associated tract anomalies","Automatic dialysis","Always severe pulmonary hypoplasia"],answer:1,explanation:"Unilateral agenesis often permits normal life, but the remaining kidney and urinary/genital tract need risk-based assessment and follow-up."},
    {q:"Severe oligohydramnios and pulmonary hypoplasia are classically linked to:",options:["Simple renal cyst","Bilateral renal agenesis","Nephroptosis","Distal hypospadias"],answer:1,explanation:"Bilateral renal agenesis can produce Potter sequence through severe oligohydramnios."},
    {q:"The usual management of typical unilateral MCDK is:",options:["Immediate nephrectomy in every case","Conservative follow-up with assessment of the opposite kidney","Chemotherapy","Alcohol injection into every cyst"],answer:1,explanation:"Most unilateral MCDKs involute and are observed; the contralateral kidney determines prognosis."},
    {q:"Which statement about ADPKD is correct?",options:["It is caused by failed embryonic tubule fusion","It is commonly associated with PKD1 or PKD2 variants","It only presents in neonates","Tolvaptan is given to every patient"],answer:1,explanation:"ADPKD is a genetic/ciliary disease, most often involving PKD1 or PKD2. Tolvaptan is selective."},
    {q:"The classic extra-renal association of ARPKD is:",options:["Congenital hepatic fibrosis","Aortic coarctation","Thyroid agenesis","Achalasia"],answer:0,explanation:"ARPKD is a kidney-liver disorder with congenital hepatic fibrosis and portal hypertension."},
    {q:"A typical simple renal cyst is:",options:["Thick-walled with enhancing nodules","Thin-walled, anechoic and without septa or enhancement","Always malignant in children","Always bilateral"],answer:1,explanation:"Typical simple cyst morphology is thin-walled, anechoic and non-enhancing without complex features."},
    {q:"The most common ectopic kidney position is:",options:["Thoracic","Pelvic","Subcutaneous","Intravesical"],answer:1,explanation:"Arrested ascent most commonly produces a pelvic kidney."},
    {q:"Which feature supports a pelvic ectopic kidney rather than nephroptosis?",options:["Long ureter","Short ureter and low-origin vessels","Normal vascular supply only","No kidney tissue"],answer:1,explanation:"True ectopia commonly has a short ureter and variable low-origin vessels."},
    {q:"Nephroptosis is best described as:",options:["Bilateral renal agenesis","Excessive renal mobility when upright, often incidental","Lower-pole fusion","A cystic dysplasia"],answer:1,explanation:"Nephroptosis is mobile kidney and is not usually a congenital renal malformation."},
    {q:"Horseshoe kidney most often results from fusion of the:",options:["Upper poles","Lower poles","Renal pelves only","Ureters"],answer:1,explanation:"Lower-pole fusion is the classic horseshoe-kidney anatomy."},
    {q:"Routine treatment of an asymptomatic horseshoe kidney is:",options:["Isthmusectomy","Nephrectomy","Observation and treatment of specific complications","Ureterosigmoidostomy"],answer:2,explanation:"Asymptomatic horseshoe kidney is observed; surgery targets complications."},
    {q:"Which statement about antenatal hydronephrosis is correct?",options:["It always proves obstruction","Many cases resolve or remain stable and need serial assessment","It always needs pyeloplasty","VCUG is mandatory in every mild case"],answer:1,explanation:"Hydronephrosis is a finding, not a diagnosis of obstruction."},
    {q:"Which pattern most strongly supports surgery for PUJ obstruction?",options:["Stable mild dilation with preserved function","Recurrent symptoms, increasing dilation and falling differential function","One normal ultrasound","Asymptomatic bifid pelvis"],answer:1,explanation:"Symptoms plus progressive anatomy and functional decline support clinically important obstruction."},
    {q:"The reference operation for confirmed PUJ obstruction is:",options:["Anderson-Hynes dismembered pyeloplasty","Cyst decortication","Routine nephrectomy","Ureterosigmoidostomy"],answer:0,explanation:"Anderson-Hynes dismembered pyeloplasty is the standard reference operation."},
    {q:"In a complete duplex system, the upper-moiety ureter tends to:",options:["Reflux more often and insert superolaterally","Insert inferomedially and become ectopic or form a ureterocele","Always end normally","Never obstruct"],answer:1,explanation:"The upper moiety tends toward inferomedial ectopia/ureterocele; the lower moiety tends toward reflux."},
    {q:"Continuous dribbling in a girl who otherwise voids normally most strongly suggests:",options:["Stress incontinence","Ectopic ureter below the external sphincter","Simple cyst","Nephroptosis"],answer:1,explanation:"Sphincter-bypassing ectopic ureter causes continuous leakage while normal bladder voids continue."},
    {q:"Why is continuous incontinence uncommon in boys with ectopic ureter?",options:["Boys have no ureters","Insertion is generally proximal to the external sphincter","The ureter always closes spontaneously","The kidney is always absent"],answer:1,explanation:"Male ectopic orifices are generally above the external sphincter, so continence is preserved."},
    {q:"A cystic dilation of the intravesical distal ureter is called:",options:["Ureterocele","Urachal sinus","Renal agenesis","Epispadias"],answer:0,explanation:"A ureterocele is cystic dilatation of the distal submucosal/intravesical ureter."},
    {q:"Which ureterocele situation needs urgent drainage?",options:["Asymptomatic stable lesion with preserved function","Infected obstructed ureterocele with sepsis","Incidental bifid pelvis","Simple renal cyst"],answer:1,explanation:"Infection plus obstruction is an emergency requiring drainage and antimicrobial care."},
    {q:"A megaureter may be:",options:["Only obstructed","Only refluxing","Obstructed, refluxing, or non-obstructed/non-refluxing","Always malignant"],answer:2,explanation:"Diameter alone does not define the mechanism."},
    {q:"Urine leaking from the umbilicus suggests:",options:["Urachal cyst only","Patent urachus","Ectopic kidney","Hypospadias"],answer:1,explanation:"A patent channel between bladder and umbilicus allows urine to leak externally."},
    {q:"Which statement about asymptomatic urachal remnants is correct?",options:["All require prophylactic excision","Conservative management can be appropriate","They always become malignant in childhood","They require dialysis"],answer:1,explanation:"Incidental asymptomatic remnants are commonly observed."},
    {q:"At birth, the first priority in classic bladder exstrophy is:",options:["Dry the mucosa with alcohol","Protect the exposed mucosa and refer to a specialist centre","Routine circumcision","Delay all assessment for months"],answer:1,explanation:"A moist non-adherent barrier protects tissue while specialist referral is arranged."},
    {q:"Which older approach carries major metabolic, infectious and malignancy risks?",options:["Ultrasound","Ureterosigmoidostomy/bowel urinary diversion","MAG3 renography","Topical steroid"],answer:1,explanation:"Bowel urinary diversions require lifelong follow-up because of substantial risks."},
    {q:"Asymptomatic foreskin non-retractability in a young boy is usually:",options:["Physiological","An emergency","Always BXO","A sign of renal agenesis"],answer:0,explanation:"Physiological non-retractability and adhesions are common before puberty."},
    {q:"First-line treatment for symptomatic pathological phimosis is:",options:["Forced retraction","Topical corticosteroid","Immediate urinary diversion","Chemotherapy"],answer:1,explanation:"Topical corticosteroid is first-line; forced retraction should be avoided."},
    {q:"Paraphimosis requires:",options:["Observation for several weeks","Urgent reduction","Routine antibiotics only","No treatment"],answer:1,explanation:"The trapped constricting foreskin risks ischemia and requires urgent reduction."},
    {q:"Epispadias is:",options:["A ventrally displaced meatus","A dorsally open urethra often linked to bladder exstrophy","A renal cyst","A duplicated ureter"],answer:1,explanation:"Epispadias is a dorsal urethral opening and often forms part of the exstrophy spectrum."},
    {q:"Which finding is typical of hypospadias?",options:["Dorsal meatal opening","Ventral meatus with dorsal hooded foreskin","Urine from umbilicus","Fused renal lower poles"],answer:1,explanation:"Hypospadias classically combines ventral meatal displacement, dorsal hood and possible curvature."},
    {q:"Before hypospadias reconstruction, which procedure should be avoided?",options:["Ultrasound","Circumcision","Clinical examination","Blood pressure measurement"],answer:1,explanation:"Foreskin may be needed for repair."},
    {q:"The usual age for primary hypospadias repair is:",options:["At birth in every case","6–18 months","After age 18 years only","Never"],answer:1,explanation:"EAU guidance suggests primary repair at 6–18 months."},
    {q:"Proximal hypospadias with bilateral undescended testes requires:",options:["Routine circumcision","Prompt evaluation for a difference/disorder of sex development","No further assessment","Treatment as simple phimosis"],answer:1,explanation:"This combination is a DSD red flag and requires multidisciplinary evaluation."},
    {q:"Why is postnatal ultrasound often performed after about 48 hours in stable cases?",options:["To increase radiation","Early dehydration may underestimate dilation","The kidneys do not exist before then","VCUG must always come first"],answer:1,explanation:"Low neonatal urine output can make early dilation appear less severe."},
    {q:"MAG3 is most useful for:",options:["Assessing drainage and differential renal function","Diagnosing phimosis","Visualizing foreskin adhesions","Measuring portal pressure"],answer:0,explanation:"MAG3 diuretic renography assesses drainage and split renal function."},
    {q:"Which is the best final memory rule?",options:["Treat every anatomical variant surgically","One kidney—protect it; dilated system—follow function; continuous dribble—think ectopic ureter; exposed bladder—protect and refer; hypospadias—do not circumcise","All cysts are malignant","Every hydronephrosis needs VCUG and pyeloplasty"],answer:1,explanation:"This line captures the chapter's high-yield safety and management principles."}
  ];

  const labels = Object.fromEntries(navGroups.flatMap(g=>g.items).map(item=>[item.id,item.label]));
  window.VHLabData = {navGroups,clusters,modules,anomalyProfiles,cysticProfiles,cases,flashcards,quiz,labels};
})();
