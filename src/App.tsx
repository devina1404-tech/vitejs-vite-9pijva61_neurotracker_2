import React, { useState, useRef, useEffect } from 'react';

// --- Inline Icon Components (Replacing lucide-react) ---

const IconBase = ({ children, className, ...props }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className} 
    {...props}
  >
    {children}
  </svg>
);

const Dna = (props) => (
  <IconBase {...props}>
    <path d="M2 15c6.667-6 13.333 0 20-6" />
    <path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993" />
    <path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993" />
    <path d="M17 6l-2.5-2.5" />
    <path d="M14 8l-1-1" />
    <path d="M7 18l2.5 2.5" />
    <path d="M3.5 12l1.5 1.5" />
    <path d="M20 12l-1.5-1.5" />
    <path d="M10 21l-1 1" />
    <path d="M15 3l1-1" />
  </IconBase>
);

const Zap = (props) => (
  <IconBase {...props}>
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
  </IconBase>
);

const Smartphone = (props) => (
  <IconBase {...props}>
    <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
    <path d="M12 18h.01" />
  </IconBase>
);

const Pill = (props) => (
  <IconBase {...props}>
    <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
    <path d="m8.5 8.5 7 7" />
  </IconBase>
);

const BrainCircuit = (props) => (
  <IconBase {...props}>
    <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
    <path d="M9 13a4.5 4.5 0 0 0 3-4" />
    <path d="M6.003 5.125A3 3 0 0 1 19.5 16" />
    <path d="M12 18a4 4 0 0 0 4-3.464 4.004 4.004 0 0 0 3.498-6.036 4 4 0 0 0-1.04-6.32" />
    <path d="M12 13h4.5a2 2 0 1 0 2-2h-2" />
  </IconBase>
);

const Activity = (props) => (
  <IconBase {...props}>
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </IconBase>
);

const Shield = (props) => (
  <IconBase {...props}>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  </IconBase>
);

const Waves = (props) => (
  <IconBase {...props}>
    <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
  </IconBase>
);

const Atom = (props) => (
  <IconBase {...props}>
    <circle cx="12" cy="12" r="1" />
    <path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z" />
    <path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z" />
  </IconBase>
);

const Syringe = (props) => (
  <IconBase {...props}>
    <path d="m18 2 4 4" />
    <path d="m17 7 3-3" />
    <path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5" />
    <path d="m9 11 4 4" />
    <path d="m5 19-3 3" />
    <path d="m14 4 6 6" />
  </IconBase>
);

const Link = (props) => (
  <IconBase {...props}>
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </IconBase>
);

const Sprout = (props) => (
  <IconBase {...props}>
    <path d="M7 20h10" />
    <path d="M10 20c5.5-2.5.8-6.4 3-10" />
    <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
    <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
  </IconBase>
);

const Menu = (props) => (
  <IconBase {...props}>
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </IconBase>
);

const X = (props) => (
  <IconBase {...props}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </IconBase>
);

const ChevronDown = (props) => (
  <IconBase {...props}>
    <path d="m6 9 6 6 6-6" />
  </IconBase>
);

const Search = (props) => (
  <IconBase {...props}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </IconBase>
);

const Stethoscope = (props) => (
  <IconBase {...props}>
    <path d="M4.8 2.3A.3.3 0 0 0 5 2h3a.3.3 0 0 0 .2.3C9 2.9 9 5 9 5v12a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V5c0 0 0-2.1.8-2.7Z" />
    <path d="M10 4v6a6 6 0 0 0 12 0V4" />
    <path d="M22 2v2" />
    <path d="M20 2v2" />
  </IconBase>
);

const Baby = (props) => (
  <IconBase {...props}>
    <path d="M9 12h.01" />
    <path d="M15 12h.01" />
    <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
    <path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />
  </IconBase>
);

const Bone = (props) => (
  <IconBase {...props}>
    <path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z" />
  </IconBase>
);

const Flower = (props) => (
  <IconBase {...props}>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5" />
    <path d="M12 7.5V9" />
    <path d="M7.5 12H9" />
    <path d="M16.5 12H15" />
    <path d="M12 16.5V15" />
    <path d="M8 8l.707.707" />
    <path d="M16 16l-.707-.707" />
    <path d="M8 16l.707-.707" />
    <path d="M16 8l-.707.707" />
  </IconBase>
);

// --- Data Definitions ---

// Mapped icons for every treatment type
const treatmentIcons = {
  "Gene Therapy": <Dna className="w-5 h-5 text-blue-500" />,
  "CAR-T Cell Therapy": <Shield className="w-5 h-5 text-purple-500" />,
  "Nanomedicine": <Atom className="w-5 h-5 text-teal-500" />,
  "Focused Ultrasound": <Waves className="w-5 h-5 text-cyan-500" />,
  "BCI": <BrainCircuit className="w-5 h-5 text-pink-500" />,
  "Immunotherapy": <Syringe className="w-5 h-5 text-rose-500" />,
  "ASO": <Link className="w-5 h-5 text-indigo-500" />,
  "Small Molecule / Drug": <Pill className="w-5 h-5 text-green-500" />,
  "Digital Therapeutic": <Smartphone className="w-5 h-5 text-orange-500" />,
  "Neuromodulation": <Zap className="w-5 h-5 text-yellow-500" />,
  "Stem Cell": <Sprout className="w-5 h-5 text-lime-500" />,
  "Psychedelics": <Flower className="w-5 h-5 text-fuchsia-500" />
};

// Treatment Descriptions
const treatmentDescriptions = {
  "Gene Therapy": "A technique that modifies a person's genes to treat or cure disease. It works by replacing a faulty gene, inactivating a detailed gene, or introducing a new gene into the body to help fight disease.",
  "CAR-T Cell Therapy": "Chimeric Antigen Receptor T-cell therapy is a way to get immune cells called T cells (a type of white blood cell) to fight specific cells by changing them in the laboratory so they can find and destroy pathogenic cells.",
  "Nanomedicine": "The medical application of nanotechnology. It ranges from the medical applications of nanomaterials and biological devices to nanoelectronic biosensors, often used to cross the blood-brain barrier.",
  "Focused Ultrasound": "A non-invasive therapeutic technology that focuses beams of ultrasonic energy precisely and accurately on targets deep in the brain without damaging surrounding normal tissue, often used to open the BBB.",
  "BCI": "Brain-Computer Interfaces are systems that bridge the gap between the human brain and external devices, allowing for direct communication and control often used to restore motor function.",
  "Immunotherapy": "A type of cancer treatment that helps your immune system fight cancer. In neurology, it is often used to target specific proteins like amyloid-beta or tau.",
  "ASO": "Antisense Oligonucleotides are short, synthetic, single-stranded oligodeoxynucleotides that can alter RNA processing and protein expression to treat genetic disorders.",
  "Small Molecule / Drug": "Traditional pharmaceutical compounds with low molecular weight that can easily enter cells and affect other molecules, such as proteins, to treat diseases.",
  "Digital Therapeutic": "Evidence-based therapeutic interventions driven by high-quality software programs to prevent, manage, or treat a medical disorder or disease.",
  "Neuromodulation": "The alteration of nerve activity through targeted delivery of a stimulus, such as electrical stimulation or chemical agents, to specific neurological sites in the body.",
  "Stem Cell": "Regenerative medicine using undifferentiated cells that can differentiate into specialized cells and can divide (through mitosis) to produce more stem cells.",
  "Psychedelics": "A class of hallucinogenic compounds (like psilocybin, LSD, MDMA) being investigated for their ability to rapidly promote neuroplasticity and rewire neural circuits in psychiatric disorders."
};

const database = {
  // Neurological
  "Alzheimer's Disease": [
    { type: "Immunotherapy", name: "Remternetug", company: "Eli Lilly", status: "Phase 3 (Positive Data)", moa: "Next-gen subcutaneous (at-home) anti-amyloid antibody; clears plaque faster than Donanemab." },
    { type: "Small Molecule / Drug", name: "Donanemab (Kisunla)", company: "Eli Lilly", status: "FDA Approved (2024)", moa: "Targets N3pG amyloid plaques to clear them from the brain." },
    { type: "Small Molecule / Drug", name: "Lecanemab (Leqembi)", company: "Eisai / Biogen", status: "FDA Approved", moa: "Binds to soluble amyloid-beta protofibrils to prevent plaque formation." },
    { type: "Focused Ultrasound", name: "Exablate Neuro", company: "Insightec", status: "Pivotal Trials (2025)", moa: "Opens Blood-Brain Barrier (BBB) for drug delivery." },
    { type: "Gene Therapy", name: "LX1001", company: "Lexeo Therapeutics", status: "Phase 1/2", moa: "Delivers APOE2 gene to APOE4 carriers." },
    { type: "Nanomedicine", name: "Bioactive Nanoparticles", company: "UCL / IBEC", status: "Preclinical (2025)", moa: "Nanoparticles that act as drugs to restore BBB function." },
    { type: "Immunotherapy", name: "UB-311", company: "Vaxxinity", status: "Phase 2b", moa: "Peptide vaccine against toxic amyloid oligomers." }
  ],
  "Parkinson's Disease": [
    { type: "Small Molecule / Drug", name: "Vyalev (Foscarbidopa)", company: "AbbVie", status: "FDA Approved (2025)", moa: "24-hour continuous subcutaneous infusion of levodopa/carbidopa prodrugs." },
    { type: "Stem Cell", name: "Bemdaneprocel", company: "BlueRock (Bayer)", status: "Phase 2 (2025)", moa: "Implantation of dopamine-producing neurons." },
    { type: "Small Molecule / Drug", name: "Lixisenatide", company: "Sanofi / Cure Parkinson's", status: "Phase 2", moa: "GLP-1 agonist; reduces neuroinflammation." },
    { type: "Gene Therapy", name: "AAV-GAD", company: "MeiraGTx", status: "Phase 1/2", moa: "Delivers GAD gene to calm overactive motor circuits." },
    { type: "Small Molecule / Drug", name: "Ambroxol", company: "Cure Parkinson's", status: "Phase 3", moa: "Increases GCase enzyme to clear cellular waste." },
    { type: "Focused Ultrasound", name: "Exablate Neuro", company: "Insightec", status: "FDA Approved", moa: "Ablation of globus pallidus for motor symptoms." }
  ],
  "ALS": [
    { type: "Small Molecule / Drug", name: "Masitinib", company: "AB Science", status: "Phase 3", moa: "Tyrosine kinase inhibitor targeting mast cells and microglia to reduce neuroinflammation." },
    { type: "Gene Therapy", name: "AMT-162", company: "uniQure", status: "Preclinical/Early Phase", moa: "AAV gene therapy silencing SOD1 using miQURE technology." },
    { type: "Immunotherapy", name: "COYA 302", company: "Coya Therapeutics", status: "Phase 2 (Positive Topline)", moa: "Combination biologic (IL-2 + CTLA-4 Ig) expanding Tregs to turn off neuroinflammation." },
    { type: "ASO", name: "Tofersen (Qalsody)", company: "Biogen", status: "FDA Approved", moa: "Degrades SOD1 mRNA in genetic ALS." },
    { type: "Nanomedicine", name: "CNM-Au8", company: "Clene Nanomedicine", status: "Phase 2/3 (NDA 2026)", moa: "Gold nanocrystals improving mitochondrial energy (ATP)." },
    { type: "ASO", name: "Jacifusen", company: "n-Lorem Foundation", status: "N-of-1 Trials", moa: "Personalized ASOs for ultra-rare mutations." }
  ],
  "Huntington's Disease": [
    { type: "Small Molecule / Drug", name: "Pridopidine", company: "Prilenia Therapeutics", status: "Under Regulatory Review", moa: "Sigma-1 receptor agonist that promotes neuroprotection and BDNF secretion." },
    { type: "Gene Therapy", name: "AMT-130", company: "uniQure", status: "Phase 1/2 (Positive 2025 Data)", moa: "AAV5 vector delivering microRNA to lower huntingtin." },
    { type: "ASO", name: "WVE-003", company: "Wave Life Sciences", status: "Phase 1/2", moa: "Selectively targets mutant huntingtin allele." },
    { type: "ASO", name: "Tominersen", company: "Roche", status: "Phase 2", moa: "Non-selective huntingtin lowering." }
  ],
  "Multiple Sclerosis": [
    { type: "CAR-T Cell Therapy", name: "KYV-101", company: "Kyverna Therapeutics", status: "Phase 2 (KYSA-7)", moa: "CD19-directed CAR-T therapy specifically tested for Progressive MS." },
    { type: "Small Molecule / Drug", name: "Tolebrutinib", company: "Sanofi", status: "Regulatory Review", moa: "Brain-penetrant BTK inhibitor; efficacy in Non-Relapsing Secondary Progressive MS." },
    { type: "Small Molecule / Drug", name: "Fenebrutinib", company: "Roche", status: "Phase 3 (2025 Data)", moa: "BTK Inhibitor; blocks B-cell/microglia activation." },
    { type: "CAR-T Cell Therapy", name: "Obe-cel", company: "Autolus / UCL", status: "Phase 1", moa: "Resets immune system by targeting CD19+ B-cells." },
    { type: "Nanomedicine", name: "CNM-Au8", company: "Clene Nanomedicine", status: "Phase 2", moa: "Gold nanocrystals for remyelination." }
  ],
  "Stroke": [
    { type: "Small Molecule / Drug", name: "Next-Gen Stent Retrievers", company: "Stryker / Medtronic", status: "FDA Approved", moa: "Mechanical clot removal devices with smart sensing for improved first-pass effect." },
    { type: "BCI", name: "Stentrode", company: "Synchron", status: "Pivotal Trial Prep (2025)", moa: "Endovascular BCI for digital control." },
    { type: "Stem Cell", name: "SB623", company: "SanBio", status: "Approved (Japan)", moa: "Bone marrow stem cells to trigger regeneration." },
    { type: "Small Molecule / Drug", name: "Nerinetide", company: "NoNO Inc.", status: "Phase 3", moa: "Blocks excitotoxic cell death." }
  ],
  "Drug Resistant Epilepsy": [
    { type: "Small Molecule / Drug", name: "XEN1101", company: "Xenon Pharma", status: "Phase 3 (Data Readout)", moa: "Kv7.2/7.3 potassium channel opener; reduces hyperexcitability without older drug toxicity." },
    { type: "ASO", name: "STK-001", company: "Stoke Therapeutics", status: "Phase 1/2", moa: "Upregulates protein production (TANGO technology) for Dravet Syndrome." },
    { type: "Gene Therapy", name: "NRTX-1001", company: "Neurona Therapeutics", status: "Phase 1/2", moa: "Implantation of inhibitory interneurons." },
    { type: "Neuromodulation", name: "RNS System (AI)", company: "NeuroPace", status: "FDA Approved", moa: "Closed-loop brain stimulation." }
  ],
  "Autism": [
    { type: "Gene Therapy", name: "IDCT", company: "Taysha Gene Therapies", status: "Phase 1/2", moa: "Intrathecal AAV9 gene therapy for Rett Syndrome (MECP2)." },
    { type: "Small Molecule / Drug", name: "Balovaptan", company: "Roche", status: "Terminated/Failed", moa: "V1a receptor antagonist." },
    { type: "Gene Therapy", name: "NGN-401", company: "Neurogene", status: "Phase 1/2", moa: "MECP2 gene therapy for Rett Syndrome." },
    { type: "Small Molecule / Drug", name: "Trofinetide", company: "Acadia", status: "FDA Approved", moa: "IGF-1 analog for Rett Syndrome." },
    { type: "Small Molecule / Drug", name: "AB-2004", company: "Axial Therapeutics", status: "Phase 2", moa: "Gut-restricted drug removing uremic toxins." }
  ],
  "Essential Tremor": [
    { type: "Small Molecule / Drug", name: "Ulixacaltamide", company: "Praxis Precision", status: "Phase 3", moa: "CaV3.x Blocker; inhibits T-type calcium channels to calm tremor circuits." }
  ],
  // Psychiatric
  "Schizophrenia": [
    { type: "Small Molecule / Drug", name: "Emraclidine", company: "AbbVie (Cerevel)", status: "Failed Phase 2 (2024)", moa: "M4 Positive Allosteric Modulator." },
    { type: "Small Molecule / Drug", name: "Iclepertin", company: "Boehringer Ingelheim", status: "Phase 3 Failed", moa: "GlyT1 Inhibitor aimed at cognition." },
    { type: "Small Molecule / Drug", name: "NBI-1117568", company: "Neurocrine Bio", status: "Phase 3 (Enrolling)", moa: "Selective M4 Agonist; targets psychosis with fewer GI side effects than mixed agonists." },
    { type: "Small Molecule / Drug", name: "Cobenfy (KarXT)", company: "BMS", status: "FDA Approved (2024)", moa: "Muscarinic agonist (M1/M4); no dopamine blocking." },
    { type: "Small Molecule / Drug", name: "Brilaroxazine", company: "Reviva", status: "Phase 3 Positive", moa: "Serotonin-Dopamine modulator." },
    { type: "Neuromodulation", name: "ALTO-101", company: "Alto Neuroscience", status: "Phase 2", moa: "PDE4 Inhibitor (Transdermal) for cognition." }
  ],
  "Psychosis": [
    { type: "Small Molecule / Drug", name: "Cobenfy (KarXT)", company: "BMS", status: "FDA Approved (2024)", moa: "Targeting muscarinic receptors to reduce psychosis without D2 blockade." },
    { type: "Small Molecule / Drug", name: "Pimavanserin", company: "Acadia", status: "FDA Approved", moa: "Serotonin inverse agonist for Parkinson's Disease Psychosis." }
  ],
  "Depression (MDD/TRD)": [
    { type: "Small Molecule / Drug", name: "ALTO-300", company: "Alto Neuroscience", status: "Phase 2b", moa: "Pharmacogenomic antidepressant (Agomelatine-like) for specific EEG biomarkers." },
    { type: "Small Molecule / Drug", name: "Aticaprant", company: "Janssen (J&J)", status: "Phase 3 (NDA Prep)", moa: "Selective KOR Antagonist; specifically targets anhedonia (loss of pleasure)." },
    { type: "Psychedelics", name: "COMP360 (Psilocybin)", company: "Compass Pathways", status: "Phase 3 (2025)", moa: "Psychedelic; induces rapid neuroplasticity." },
    { type: "Digital Therapeutic", name: "Rejoyn", company: "Otsuka / Click", status: "FDA Cleared", moa: "Brain training app targeting amygdala." },
    { type: "Small Molecule / Drug", name: "Navacaprant", company: "Neumora", status: "Phase 3", moa: "Kappa opioid receptor antagonist." }
  ],
  "Anxiety": [
    { type: "Psychedelics", name: "MM-120 (LSD)", company: "MindMed", status: "Phase 3", moa: "LSD D-Tartrate; rapid anxiety remission." },
    { type: "Small Molecule / Drug", name: "Fasedienol", company: "VistaGen", status: "Phase 3", moa: "Pherine nasal spray targeting olfactory-amygdala circuit." },
    { type: "Digital Therapeutic", name: "Daylight", company: "Big Health", status: "Guideline Rec.", moa: "CBT app for worry reduction." }
  ],
  "PTSD": [
    { type: "Psychedelics", name: "Psilocybin", company: "Various Academic/Compass", status: "Phase 2", moa: "Psychedelic therapy promoting neuroplasticity and trauma processing." },
    { type: "Psychedelics", name: "MDMA-Assisted Therapy", company: "Lykos", status: "Phase 3 (New)", moa: "Empathogen; reduces fear response during therapy." },
    { type: "Small Molecule / Drug", name: "SPC-15", company: "Silo Pharma", status: "Preclinical", moa: "Intranasal 5-HT4 agonist." }
  ],
  "Bipolar Disorder": [
    { type: "Small Molecule / Drug", name: "NRX-100", company: "NRx Pharma", status: "Phase 2b/3", moa: "IV Ketamine (preservative-free) for acute suicidal ideation." },
    { type: "Small Molecule / Drug", name: "ALTO-100", company: "Alto Neuroscience", status: "Phase 2b", moa: "BDNF Enhancer targeting patients with 'low neural flexibility'." },
    { type: "Small Molecule / Drug", name: "NRx-101", company: "NRx Pharma", status: "NDA Prep", moa: "NMDA antagonist for suicidal depression." },
    { type: "Small Molecule / Drug", name: "Caplyta", company: "Intra-Cellular", status: "FDA Approved", moa: "Modulator for depressive episodes." }
  ],
  "OCD": [
    { type: "Psychedelics", name: "Psilocybin", company: "Imperial College / Yale", status: "Phase 2", moa: "Psychedelic therapy to break rigid thinking loops." },
    { type: "Small Molecule / Drug", name: "Troriluzole", company: "Biohaven", status: "Phase 3", moa: "Glutamate modulator." },
    { type: "Neuromodulation", name: "Deep TMS", company: "BrainsWay", status: "FDA Approved", moa: "Magnetic pulses targeting deep brain structures." }
  ],
  // Spinal / Other
  "Spinal Cord Injury": [
    { type: "Nanomedicine", name: "CBD-IN", company: "Univ. Rochester / Harvard", status: "Preclinical", moa: "Cannabidiol (CBD) encapsulated in nanomicelles to cross BBB and silence pain circuits." },
    { type: "Stem Cell", name: "Oligodendrocyte Progenitor Cells (OPC1)", company: "Lineage Cell Therapeutics", status: "Phase 1/2", moa: "Implantation of progenitor cells to remyelinate damaged axons." },
    { type: "Small Molecule / Drug", name: "Suzetrigine (VX-548)", company: "Vertex Pharma", status: "FDA Approved", moa: "NaV1.8 Inhibitor; non-opioid painkiller for neuropathic pain." },
    { type: "BCI", name: "Stentrode", company: "Synchron", status: "Pivotal Trials", moa: "Endovascular BCI." },
    { type: "Small Molecule / Drug", name: "NVG-291", company: "NervGen", status: "Phase 1b/2a", moa: "Inhibits PTPσ to allow nerve regrowth." },
    { type: "Small Molecule / Drug", name: "Thiorphan", company: "UC San Diego", status: "Preclinical", moa: "Activates regeneration genes." }
  ],
  "DMD": [
    { type: "Gene Therapy", name: "CRISPR-Cas9 Therapeutics", company: "Vertex / Sarepta", status: "Early Clinical", moa: "Gene editing to permanently 'cut out' the faulty exon in DNA." },
    { type: "ASO", name: "Brogidirsen", company: "NS Pharma", status: "Phase 2", moa: "Exon 44 skipping." },
    { type: "Small Molecule / Drug", name: "Sevasemten", company: "Edgewise", status: "Phase 2", moa: "Myosin inhibitor protecting muscle fibers." },
    { type: "Gene Therapy", name: "Elevidys", company: "Sarepta", status: "FDA Approved", moa: "Micro-dystrophin gene delivery." }
  ],
  "SMA": [
    { type: "Small Molecule / Drug", name: "Risdiplam (Evrysdi)", company: "Roche", status: "FDA Approved", moa: "Oral splicing modifier increasing SMN protein levels." },
    { type: "Immunotherapy", name: "Apitegromab", company: "Scholar Rock", status: "BLA Resubmission", moa: "Myostatin inhibitor to build muscle." },
    { type: "ASO", name: "Nusinersen (High Dose)", company: "Biogen", status: "Regulatory Review", moa: "High dose SMN upregulation." }
  ],
  "Myasthenia Gravis": [
    { type: "Small Molecule / Drug", name: "Zilucoplan (Zilbrysq)", company: "UCB", status: "FDA Approved", moa: "Peptide inhibitor of complement C5." },
    { type: "Immunotherapy", name: "Nipocalimab", company: "J&J", status: "FDA Approved (2025)", moa: "FcRn blocker removes autoantibodies." },
    { type: "CAR-T Cell Therapy", name: "Descartes-08", company: "Cartesian", status: "Phase 2b", moa: "RNA-engineered CAR-T targeting BCMA." }
  ],
  "TBI": [
    { type: "Other", name: "BOOST-3 Strategy", company: "Univ. of Chicago / NIH", status: "Phase 3", moa: "ICU protocol comparing ICP vs. ICP+Brain Oxygen monitoring." },
    { type: "Stem Cell", name: "Mesenchymal Stem Cells", company: "DVC Stem / Others", status: "Phase 2/Case Studies", moa: "IV infusion to reduce inflammation and secrete neurotrophic factors." },
    { type: "Small Molecule / Drug", name: "TRACK-TBI-APT Drugs", company: "UCSF / DoD", status: "Phase 2/3", moa: "Adaptive trial of existing neuroprotective drugs." },
    { type: "BCI", name: "Blindsight", company: "Neuralink", status: "Breakthrough Status", moa: "Visual cortex implant." }
  ]
};

// --- Dropdown Component ---
const HomeDropdown = ({ title, icon, items, onSelect, type = "condition" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full h-full min-h-[120px] sm:min-h-[140px] flex flex-col items-center justify-center p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-lg hover:border-indigo-300 hover:-translate-y-1 transition-all duration-300 group"
      >
        <div className="bg-indigo-50 p-4 rounded-full mb-4 group-hover:bg-indigo-100 transition-colors">
          {React.cloneElement(icon, { className: "w-8 h-8 text-indigo-600" })}
        </div>
        <span className="font-bold text-slate-800 text-lg group-hover:text-indigo-700">{title}</span>
        <div className="flex items-center text-xs text-slate-400 mt-2 font-medium uppercase tracking-wider">
           Select <ChevronDown className="w-3 h-3 ml-1" />
        </div>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-xl shadow-xl border border-slate-100 z-50 overflow-hidden animate-fade-in max-h-80 overflow-y-auto">
          <div className="py-2">
            {items.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  onSelect(item);
                  setIsOpen(false);
                }}
                className="w-full text-left px-5 py-3 text-sm text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 border-b border-slate-50 last:border-0 flex items-center gap-2 transition-colors"
              >
                {type === "treatment" && treatmentIcons[item]}
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// --- Main Treatment Card Component ---
const TreatmentCard = ({ item }) => {
  const getBadgeColor = (status) => {
    if (status.includes("Approved") || status.includes("Cleared")) return "bg-green-100 text-green-800 border-green-200";
    if (status.includes("Phase 3")) return "bg-blue-100 text-blue-800 border-blue-200";
    if (status.includes("Phase 2")) return "bg-yellow-100 text-yellow-800 border-yellow-200";
    if (status.includes("Phase 1")) return "bg-orange-100 text-orange-800 border-orange-200";
    if (status.includes("Preclinical")) return "bg-gray-100 text-gray-800 border-gray-200";
    if (status.includes("Failed") || status.includes("Rejected")) return "bg-red-100 text-red-800 border-red-200";
    return "bg-indigo-100 text-indigo-800 border-indigo-200";
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3 w-full">
          <div className="p-2 bg-slate-50 rounded-lg shrink-0">
            {treatmentIcons[item.type] || <Activity className="w-5 h-5 text-gray-400"/>}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-bold text-slate-800 text-lg leading-tight break-words">{item.name}</h3>
            <p className="text-sm text-slate-500 font-medium mt-1 truncate">{item.company}</p>
          </div>
        </div>
      </div>
      
      <div className="space-y-3 flex-grow">
        <div className="inline-block">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${getBadgeColor(item.status)}`}>
            {item.status}
          </span>
        </div>

        <div className="flex items-start gap-2 text-sm text-slate-600 pt-2 border-t border-slate-50">
          <span className="font-semibold text-slate-400 text-xs uppercase tracking-wider w-16 mt-0.5 shrink-0">Mech</span>
          <p className="flex-1 leading-relaxed text-slate-700 break-words">{item.moa}</p>
        </div>
        
        {item.condition && (
           <div className="flex items-center gap-2 text-sm text-slate-600 mt-2 pt-2 border-t border-slate-50">
             <span className="font-semibold text-slate-400 text-xs uppercase tracking-wider w-16 shrink-0">For</span>
             <span className="font-bold text-indigo-600 break-words">{item.condition}</span>
           </div>
        )}
      </div>
    </div>
  );
};

// --- Main App Component ---
const App = () => {
  const [activeCategory, setActiveCategory] = useState("Home");
  const [filteredData, setFilteredData] = useState([]);
  const [viewMode, setViewMode] = useState("condition"); // 'condition' or 'treatment'
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [stylesLoaded, setStylesLoaded] = useState(false);
  const [mountKey, setMountKey] = useState(0); // Key to force re-render

  // Inject Tailwind CSS for styling in environments without build steps
  useEffect(() => {
    // Check if script already exists to avoid duplicates
    if (document.querySelector('script[src="https://cdn.tailwindcss.com"]')) {
      setStylesLoaded(true);
      // Force remount to ensure existing styles apply to new React tree
      setTimeout(() => setMountKey(prev => prev + 1), 100);
      return;
    }

    const script = document.createElement('script');
    script.src = "https://cdn.tailwindcss.com";
    script.async = true;
    script.onload = () => {
        setStylesLoaded(true);
        // Force remount after script load
        setTimeout(() => setMountKey(prev => prev + 1), 100);
    };
    document.head.appendChild(script);
  }, []);

  // Categories definitions
  const menus = {
    neurological: ["Alzheimer's Disease", "Parkinson's Disease", "Multiple Sclerosis", "Drug Resistant Epilepsy", "ALS", "Huntington's Disease", "Stroke", "Autism", "Essential Tremor"],
    psychiatric: ["Bipolar Disorder", "Anxiety", "Depression (MDD/TRD)", "PTSD", "Psychosis", "Schizophrenia", "OCD"],
    spinalOther: ["Spinal Cord Injury", "DMD", "SMA", "Myasthenia Gravis", "TBI"],
    treatments: Object.keys(treatmentIcons) // Dynamically load all treatment types
  };

  const handleConditionClick = (condition) => {
    setActiveCategory(condition);
    setViewMode("condition");
    setFilteredData(database[condition] || []);
    setIsMobileMenuOpen(false);
  };

  const handleTreatmentFilter = (treatmentType) => {
    setActiveCategory(treatmentType);
    setViewMode("treatment");
    
    // Search entire database for this treatment type
    let results = [];
    Object.keys(database).forEach(condition => {
      const matches = database[condition].filter(item => {
        if (treatmentType === "Other") return item.type === "Other";
        return item.type === treatmentType || item.type.includes(treatmentType);
      });
      // Add condition context
      const matchesWithContext = matches.map(m => ({...m, condition}));
      results = [...results, ...matchesWithContext];
    });
    setFilteredData(results);
    setIsMobileMenuOpen(false);
  };

  const handleHomeClick = () => {
    setActiveCategory("Home");
    setFilteredData([]);
    setIsMobileMenuOpen(false);
  }

  return (
    <div 
      key={mountKey} // Force full re-render on style load
      className="min-h-screen font-sans text-slate-900 selection:bg-indigo-100 overflow-x-hidden w-full transition-opacity duration-500 ease-in-out"
      style={{
        opacity: stylesLoaded ? 1 : 0,
        backgroundColor: '#f8fafc', // bg-slate-50
        width: '100%' // Ensure full width
      }}
    >
      
      {/* Navbar */}
      <nav 
        className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm backdrop-blur-md bg-white/90 w-full"
        style={{ width: '100%', maxWidth: '100%' }} // Inline style fallback
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center cursor-pointer group" onClick={handleHomeClick}>
              <div className="p-2 bg-indigo-50 rounded-lg group-hover:bg-indigo-100 transition-colors mr-3">
                 <BrainCircuit className="w-6 h-6 text-indigo-600" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-violet-700">Neuro Tracker</span>
            </div>
            
            {/* Desktop Navbar Menus (Same structure as Home Dropdowns for consistency) */}
            <div className="hidden md:flex items-center space-x-1">
              <button onClick={handleHomeClick} className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-slate-50 rounded-md transition-colors">Home</button>
            </div>

             {/* Mobile Menu Button */}
             <div className="md:hidden flex items-center">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-600 hover:bg-slate-100 rounded-md">
                {isMobileMenuOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 max-h-[80vh] overflow-y-auto shadow-xl">
             <div className="p-4 space-y-6">
                <button onClick={handleHomeClick} className="block w-full text-left font-bold text-lg text-indigo-600">Home</button>
                
                <div>
                   <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Neurological</h3>
                   <div className="grid grid-cols-1 gap-2 border-l-2 border-slate-100 pl-3">
                      {menus.neurological.map(item => (
                        <button key={item} onClick={() => handleConditionClick(item)} className="text-left text-sm text-slate-600 py-1.5">{item}</button>
                      ))}
                   </div>
                </div>

                <div>
                   <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Psychiatric</h3>
                   <div className="grid grid-cols-1 gap-2 border-l-2 border-slate-100 pl-3">
                      {menus.psychiatric.map(item => (
                        <button key={item} onClick={() => handleConditionClick(item)} className="text-left text-sm text-slate-600 py-1.5">{item}</button>
                      ))}
                   </div>
                </div>

                <div>
                   <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Spinal & Other</h3>
                   <div className="grid grid-cols-1 gap-2 border-l-2 border-slate-100 pl-3">
                      {menus.spinalOther.map(item => (
                        <button key={item} onClick={() => handleConditionClick(item)} className="text-left text-sm text-slate-600 py-1.5">{item}</button>
                      ))}
                   </div>
                </div>
             </div>
          </div>
        )}
      </nav>

      {/* Main Content Area */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 min-h-[85vh]">
        
        {activeCategory === "Home" ? (
          <div className="flex flex-col items-center justify-center py-10 lg:py-16 space-y-12 animate-fade-in-up">
            
            {/* Hero Section */}
            <div className="text-center max-w-4xl mx-auto space-y-6">
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Hope</span>
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl text-slate-600 font-light leading-relaxed">
                Discover cutting-edge treatments and innovative therapies bringing hope to millions.
              </p>
            </div>

            {/* The 4 Main Dropdown Menus */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <HomeDropdown 
                title="Neurological" 
                icon={<BrainCircuit />} 
                items={menus.neurological} 
                onSelect={handleConditionClick}
              />

              <HomeDropdown 
                title="Psychiatric" 
                icon={<Stethoscope />} 
                items={menus.psychiatric} 
                onSelect={handleConditionClick}
              />

              <HomeDropdown 
                title="Spinal & Other" 
                icon={<Bone />} 
                items={menus.spinalOther} 
                onSelect={handleConditionClick}
              />

              <HomeDropdown 
                title="Treatments" 
                icon={<Pill />} 
                items={menus.treatments} 
                onSelect={handleTreatmentFilter}
                type="treatment"
              />

            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
            {/* Results Header */}
            <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
              <div className="w-full">
                 <button onClick={handleHomeClick} className="text-sm font-medium text-slate-400 hover:text-indigo-600 mb-2 flex items-center gap-1 transition-colors">
                   &larr; Back to Home
                 </button>
                <div className="flex items-center gap-3 mb-4">
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900">{activeCategory}</h2>
                  {viewMode === "treatment" && (
                    <div className="p-2 bg-indigo-50 rounded-full shadow-sm">{treatmentIcons[activeCategory]}</div>
                  )}
                </div>
                
                {/* Treatment Overview Box - Only shows when filtering by treatment */}
                {viewMode === "treatment" && treatmentDescriptions[activeCategory] && (
                  <div className="mt-4 p-5 bg-slate-50 rounded-xl border border-slate-200 max-w-3xl">
                    <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Activity className="w-3 h-3" /> What is {activeCategory}?
                    </h3>
                    <p className="text-slate-700 text-sm leading-relaxed">
                      {treatmentDescriptions[activeCategory]}
                    </p>
                  </div>
                )}

                {viewMode === "treatment" && !treatmentDescriptions[activeCategory] && (
                  <p className="text-slate-500 mt-2">Showing all tracked therapies for this modality across all conditions.</p>
                )}
              </div>
              
              <div className="flex gap-2 shrink-0 self-start md:self-end">
                 <span className="px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-xs font-bold text-indigo-600">
                    {filteredData.length} Result{filteredData.length !== 1 && 's'} Found
                 </span>
              </div>
            </div>

            {/* Results Grid */}
            {filteredData.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredData.map((item, index) => (
                  <TreatmentCard key={index} item={item} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-white rounded-2xl border border-dashed border-slate-300">
                <div className="bg-slate-50 p-4 rounded-full inline-block mb-4">
                   <Search className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-bold text-slate-700">No Data Found</h3>
                <p className="text-slate-500 mt-2">No therapies currently tracked for this category in the 2026 database.</p>
                <button onClick={handleHomeClick} className="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition-colors">
                  Return Home
                </button>
              </div>
            )}
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 mt-12 border-t border-slate-800">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
            <div className="flex items-center text-white">
              <BrainCircuit className="w-6 h-6 mr-2 text-indigo-500" />
              <span className="text-lg font-bold">Neuro Tracker</span>
            </div>
            <p className="text-sm text-center md:text-right">© 2026 Neuro Tracker. Aggregated from ClinicalTrials.gov & FDA Data.</p>
          </div>
          
          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="text-xs text-slate-500 max-w-4xl mx-auto leading-relaxed">
              <strong className="text-slate-400">Medical Disclaimer:</strong> The content provided on this website is for informational purposes only and is not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of something you have read on this website. Treatment statuses and approvals change rapidly; please verify all information with official sources.
            </p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        .animate-fade-in {
          animation: fade-in 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;