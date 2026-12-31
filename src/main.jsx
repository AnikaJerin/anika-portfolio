import React, {useEffect, useState, useMemo, useRef} from "react";
import {createRoot} from "react-dom/client";
import {
  ArrowDown, ArrowUp, ArrowUpRight, BrainCircuit, Code2, Github, Linkedin,
  Mail, ExternalLink, Trophy, Terminal, Sparkles, Flame, Medal, BarChart3,
  BookOpen, Award, MapPin, GraduationCap, CalendarDays, CircleCheckBig,
  Eye, Cpu, MousePointer2, Building2, Briefcase, CloudSun, Box, Search,
  Atom, ScanFace, Video, Globe, MessageSquare, Mic, Star, ChevronLeft, ChevronRight,
  ArrowLeft, X, Users, Play, Pause, Car, CheckCircle2
} from "lucide-react";
import "./styles.css";

/* ─── Typewriter hook ─────────────────────────────────────────────────── */
// segments: array of { text, em } — em=true wraps in <em>
// Returns { nodes, done } where nodes is renderable JSX children
function useTypewriter(segments, { speed = 45, startDelay = 350 } = {}) {
  const flat = segments.map(s => ({ ...s, chars: [...s.text] }));
  const totalChars = flat.reduce((n, s) => n + s.chars.length, 0);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(t);
  }, [startDelay]);

  useEffect(() => {
    if (!started || count >= totalChars) return;
    const t = setTimeout(() => setCount(c => c + 1), speed);
    return () => clearTimeout(t);
  }, [started, count, totalChars, speed]);

  const done = count >= totalChars;

  // Build display nodes
  let remaining = count;
  const nodes = flat.map((seg, i) => {
    const visible = seg.chars.slice(0, remaining).join("");
    remaining = Math.max(0, remaining - seg.chars.length);
    return seg.em
      ? <em key={i}>{visible}</em>
      : <React.Fragment key={i}>{visible}</React.Fragment>;
  });

  return { nodes, done };
}

const PROFILE = {
  name: "Syeda Anika Jerin",
  short: "ANIKA JERIN",
  title: "Software Engineer · AI Engineer",
  email: "s.anikajerin@gmail.com",
  github: "https://github.com/AnikaJerin",
  linkedin: "https://www.linkedin.com/in/anika-jerin/",
  medium: "https://medium.com/@anikajerin2",
  leetcode: "https://leetcode.com/u/AnikaJerin/",
  deepml: "https://www.deep-ml.com/profile/gGq3xAXd2OeX3OUPUPNxSBUdvDh1",
  tensortonic: "https://www.tensortonic.com/profile/anikajerin2",
  hackerrank: "https://www.hackerrank.com/profile/anikajerin2",
};

const projects = [
  {
    title: "RoboWorld-WorldNav@NeurIPS 2026 — Vision-Language Navigation",
    category: "RESEARCH",
    badgeType: "research",
    badgeText: "RESEARCH",
    subCategory: "ROBOT LEARNING · MULTIMODAL AI · WORLDNAV",
    desc: "Top 19.7% in RoboWorld 2026. Built an end-to-end multimodal AI pipeline to predict a robot's full route from one image and a natural-language instruction. Combined trajectory modeling, metric depth estimation, and spatial reasoning; tested hypotheses through ablations and systematic model selection.",
    highlights: [
      { label: "Achievement", text: "Ranked top 19.7%" },
      { label: "Challenge", text: "Predict a full route from one image and an instruction" },
      { label: "AI expertise", text: "Multimodal learning, metric depth, trajectory modeling and spatial reasoning" },
      { label: "Research", text: "Hypothesis testing, ablations, model selection and systematic evaluation" },
      { label: "Engineering", text: "Designed an end-to-end AI pipeline" },
    ],
    tags: ["Multimodal AI", "Trajectory Modeling", "Metric Depth", "Spatial Reasoning", "Ablation Studies"],
    icon: "brain",
    iconBg: "linear-gradient(135deg, rgba(59, 130, 246, 0.22), rgba(14, 165, 233, 0.05))",
    iconBorder: "rgba(59, 130, 246, 0.38)",
    iconColor: "#60a5fa",
    link: "https://github.com/AnikaJerin/Roboworld-2026",
    actionText: "View case study",
    caseStudy: {
      eyebrow: "ROBOT LEARNING · VISION-LANGUAGE NAVIGATION · Language to Robot Trajectories",
      title: "RoboWorld-WorldNav@NeurIPS 2026 — Vision-Language Navigation",
      lead: "Top 19.7% in RoboWorld 2026 Track 1. Built and evaluated an end-to-end multimodal navigation pipeline that predicts a robot's full route from a single image and a natural-language instruction.",
      role: "Independent Researcher & Competitor",
      client: "RoboWorld 2026 · Track 1: WorldNav",
      tags: ["Python", "PyTorch", "Multimodal AI", "Robot Navigation", "Depth Estimation", "Trajectory Modeling", "Ablation Studies"],
      challenge: "Enable an AI system to predict complete navigation trajectories from a single camera image and a natural-language instruction, without additional visual observations during navigation. The task requires multimodal understanding, spatial reasoning, geometric inference, and continuous motion prediction under limited environmental information.",
      approach: "Independently engineered an end-to-end multimodal navigation pipeline integrating visual understanding, language conditioning, metric depth estimation, and trajectory prediction. Designed a six-mode trajectory model with specialized refinement strategies for walking and vehicle navigation, and implemented a learned counterfactual route selector to evaluate candidate refinements. Conducted ablation studies, grouped validation, and paired evaluations to identify effective components and reject refinements that did not demonstrate reliable validation gains.",
      builtHeading: "03 — CORE TECHNICAL CONTRIBUTIONS",
      features: [
        {
          icon: "layers",
          title: "Multimodal Trajectory Prediction",
          desc: "Integrated visual, linguistic, and route features to generate six candidate trajectories and decode selected paths into continuous robot-relative actions."
        },
        {
          icon: "eye",
          title: "Depth-Aware Spatial Reasoning",
          desc: "Used image-derived metric depth to inform route geometry and refine vehicle trajectories."
        },
        {
          icon: "chart",
          title: "Learned Counterfactual Route Selection",
          desc: "Implemented a learned selection mechanism to evaluate alternative trajectory refinements and retain validated predictions."
        },
        {
          icon: "shield",
          title: "Research-Driven Model Optimization",
          desc: "Applied ablation studies, controlled experiments, and validation-driven model selection to improve successive solution versions. Public-validation comparisons were reused during development."
        }
      ]
    }
  },
  {
    title: "ARC White-Box Estimation Challenge 2026",
    category: "RESEARCH",
    badgeType: "research",
    badgeText: "RESEARCH",
    subCategory: "AI SAFETY · PROBABILISTIC ML · ALIGNMENT RESEARCH CENTER",
    desc: "Ranked #52 out of 1,241 participants in a AI safety competition by the Alignment Research Center. Analytically estimated neural network neuron activations directly from weights — no forward passes — under a strict compute budget, achieving a 34% improvement in adjusted score across submissions.",
    tags: ["Probabilistic ML", "Cumulant Propagation", "AI Safety", "Numerical Optimization"],
    icon: "atom",
    iconBg: "linear-gradient(135deg, rgba(16, 185, 129, 0.22), rgba(5, 150, 105, 0.05))",
    iconBorder: "rgba(16, 185, 129, 0.38)",
    iconColor: "#34d399",
    link: "https://github.com/AnikaJerin/ARC-WhiteBox-2026",
    actionText: "View case study",
    caseStudy: {
      eyebrow: "AI SAFETY · ALIGNMENT RESEARCH CENTER · AICROWD",
      title: "ARC White-Box Estimation Challenge 2026",
      lead: "Ranked #52 out of 1,241 global competitors in a AI safety competition by the Alignment Research Center — a mathematically rigorous challenge in probabilistic machine learning that sits at the frontier of neural network interpretability research.",
      role: "Independent Researcher & Competitor",
      client: "ARC White-Box Estimation Challenge 2026 (AIcrowd · Alignment Research Center)",
      tags: ["Probabilistic ML", "Gaussian Moment Propagation", "Higher-Order Cumulants", "Python", "NumPy", "AI Safety", "FLOP-Aware Optimization", "Numerical Linear Algebra"],
      challenge: "The task: given only the weight matrices of a randomly initialized ReLU MLP (1,024 neurons × 16 layers), analytically predict the expected post-activation value of every neuron under standard Gaussian inputs — without executing a single forward pass. The scoring function was adversarial by design: adjusted error = final-layer MSE × max(0.1, FLOPs / 2⁴¹). Every accuracy gain had to be won within hard CPU time and memory limits, turning this into a constrained numerical optimization problem rather than a standard ML task. This required deep understanding of how non-Gaussian distributions evolve through repeated ReLU nonlinearities.",
      approach: "Working from an inherited MIT-licensed cumulant-propagation engine, I diagnosed a fundamental inconsistency in its fourth-order closure: different terms were using a shared scalar input metric when they each needed weight-row-specific norms. I replaced that scalar with the diagonal of the weight Gram matrix — reusing an existing elementwise weight-square computation — and applied it consistently across the K22, K13, and fourth-to-third-order source feed terms. This eliminated internal metric mismatch without adding any new matrix multiplications. I then addressed compressed source-history capacity: by increasing the oldest basis from 192 → 224 directions, I retained more historical distributional signal from earlier layers at a measured cost of only 0.89% more FLOPs. Every candidate change was evaluated on paired local networks with MSE and charged FLOPs tracked independently, and only promoted after all resource constraints passed.",
      features: [
        {
          icon: "cpu",
          title: "Fourth-Order Cumulant Closure Repair",
          desc: "Identified a metric inconsistency across K22, K13, and source feed terms in the fourth-order cumulant closure. Replaced the shared scalar with the diagonal of the weight Gram matrix — fixing the root cause of approximation degradation without any additional large matrix operation."
        },
        {
          icon: "layers",
          title: "Source-History Capacity Optimization",
          desc: "Investigated the trade-off between compressed basis size and retained distributional signal from earlier layers. Expanded the oldest basis from 192 → 224 directions — capturing more higher-order history propagated across 16 layers — at a precisely measured 0.89% FLOP cost increase."
        },
        {
          icon: "chart",
          title: "Measurable, Verified Results",
          desc: "Adjusted score improved 34%: 4.65 × 10⁻⁹ → 3.084 × 10⁻⁹. In controlled paired evaluation, V265 reduced raw MSE on all 8/8 local networks and adjusted error on 7/8. Best submission completed 50/50 public networks with zero failures — both entries selected for private re-evaluation."
        },
        {
          icon: "shield",
          title: "Principled Experimental Discipline",
          desc: "Rejected several initially promising directions — extended exact-history windows that inflated FLOP cost, batched operations that introduced hidden reshape overhead — after controlled experiments showed they did not transfer consistently. Dense-tensor reference checks independently verified every repeated-index formula before full-network evaluation."
        }
      ]
    }
  },
  {
    title: "ERP & Business Automation",
    category: "INDUSTRY",
    badgeType: "industry",
    badgeText: "INDUSTRY",
    subCategory: "ODOO FRAMEWORK · SUPPLY CHAIN & FINANCE",
    desc: "Developed an enterprise-grade distribution ERP platform using Python and Odoo Framework, centralizing multi-warehouse inventory, automated procurement, foreign purchase & Letter of Credit (LC) tracking, landed-cost accounting, and sales operations.",
    tags: ["Python", "Odoo", "PostgreSQL", "Supply Chain", "Financial Accounting", "REST APIs"],
    icon: "briefcase",
    iconBg: "linear-gradient(135deg, rgba(245, 158, 11, 0.22), rgba(217, 119, 6, 0.05))",
    iconBorder: "rgba(245, 158, 11, 0.38)",
    iconColor: "#fbbf24",
    link: "https://github.com/AnikaJerin",
    actionText: "View case study",
    caseStudy: {
      eyebrow: "ODOO · ENTERPRISE DISTRIBUTION & SUPPLY CHAIN",
      title: "ERP & Business Automation",
      lead: "Developed a high-performance, modular enterprise ERP platform powered by Python and the Odoo framework, replacing fragmented legacy workflows with unified automation across multi-warehouse inventory, procurement, international LC tracking, landed cost calculation, and financial accounting.",
      role: "Software Engineer",
      client: "Smart Technologies, Starseed, Global Automation Ltd. & Smart Hi-Tech",
      tags: ["Odoo Framework", "Python", "PostgreSQL", "Supply Chain", "Inventory & Warehouse", "Financial Accounting", "Letter of Credit (LC)", "REST APIs"],
      challenge: "Enterprise distribution operations relied on fragmented legacy systems, uncoordinated spreadsheets, and paper-driven records across multi-location warehouses. Crucial operational bottlenecks plagued foreign purchase orders, tracking multi-stage Letter of Credit (LC) consignments, calculating landed costs (tariffs, port duties, international freight), and reconciling accounts with accurate inventory valuation under high transaction volumes.",
      approach: "Led backend engineering and system customization using the Odoo (Python) framework with PostgreSQL. Architected end-to-end automated procurement-to-pay pipelines, multi-warehouse routing rules, and dynamic landed-cost calculation engines that automatically adjust general ledger asset valuations upon customs clearance. Engineered scalable RESTful integration layers and granular role-based access control, ensuring transactional atomicity and real-time auditability across all enterprise operational entities.",
      features: [
        {
          icon: "box",
          title: "Multi-Warehouse Inventory & Logistics Routing",
          desc: "Developed automated replenishment rules, warehouse transfer tracking, serial/lot traceability, and real-time stock valuation based on automated FIFO/AVCO costing."
        },
        {
          icon: "globe",
          title: "International Procurement & Letter of Credit (LC) Tracking",
          desc: "Automated end-to-end import lifecycles: foreign purchase orders, multi-stage bank LC status tracking, proforma invoicing, and customs shipment reconciliation."
        },
        {
          icon: "layers",
          title: "Dynamic Landed-Cost Calculation & Finance Engine",
          desc: "Built custom financial modules dynamically distributing freight, customs duties, insurance, and local port fees onto unit costs with automated general ledger journal entries."
        },
        {
          icon: "database",
          title: "Integrated Sales, Invoicing & Double-Entry Accounting",
          desc: "Built streamlined order-to-cash workflows connecting quotation approvals, multi-currency invoicing, tax compliance rules, and automated accounts receivable/payable reconciliation."
        }
      ]
    }
  },
  {
    title: "AI-Driven Quality Monitoring Module",
    category: "INDUSTRY",
    badgeType: "industry",
    badgeText: "INDUSTRY",
    subCategory: "ODOO ERP · AI DEFECT PREDICTION",
    desc: "Developed and integrated AI-based quality monitoring components within an enterprise ERP system, applying ML models to analyze production telemetry and textual feedback for automated defect prediction and operational quality control.",
    tags: ["Machine Learning", "Odoo", "Python", "Quality Control", "Defect Prediction"],
    icon: "cpu",
    iconBg: "linear-gradient(135deg, rgba(168, 85, 247, 0.22), rgba(126, 34, 206, 0.05))",
    iconBorder: "rgba(168, 85, 247, 0.38)",
    iconColor: "#c084fc",
    link: "https://github.com/AnikaJerin",
    actionText: "View case study",
    caseStudy: {
      eyebrow: "ODOO ERP · AI DEFECT PREDICTION",
      title: "AI-Driven Quality Monitoring Module",
      lead: "Embedded automated machine learning intelligence directly into production line ERP workflows to predict manufacturing defects before products reach packaging.",
      role: "Software Engineer & Technical Lead",
      client: "Smart Hi-Tech",
      tags: ["Machine Learning", "Odoo ERP", "Python", "Telemetry Analytics", "PostgreSQL"],
      challenge: "High-volume hardware and electronics assembly lines suffered from late-stage defect discoveries, resulting in expensive product scrappage, delayed shipments, and labor-intensive manual QA inspections.",
      approach: "Developed predictive ML pipelines integrated with Odoo manufacturing work orders. Captured real-time telemetry from production line testing sensors alongside technician logs, training supervised classification models to score defect risk in real-time.",
      features: [
        {
          icon: "cpu",
          title: "Real-Time Telemetry & Defect Scoring",
          desc: "Inference engine scoring unit failure risk based on operating temperature, assembly cycle times, and batch IDs."
        },
        {
          icon: "layers",
          title: "Automated Work Order Interception",
          desc: "Automatically intercepts high-risk assemblies inside Odoo, routing suspicious units to secondary testing."
        },
        {
          icon: "chart",
          title: "Root Cause & Supplier Batch Analytics",
          desc: "Interactive dashboards correlating defect surges with specific raw material suppliers and assembly shifts."
        },
        {
          icon: "shield",
          title: "Predictive Quality Threshold Alerts",
          desc: "Automated email and SMS notifications triggered when batch anomaly metrics exceed safety thresholds."
        }
      ]
    }
  },
  {
    title: "AI-Driven Traffic Monitoring System",
    category: "INDUSTRY",
    badgeType: "industry",
    badgeText: "INDUSTRY",
    subCategory: "COMPUTER VISION · HIGHWAY POLICE",
    desc: "Led the development of a production-scale traffic monitoring and auto-fining system for real-world violation detection, collaborating with international organizations. Developed CV pipelines for vehicle tracking, speeding/wrong-way detection, and ANPR using YOLO, Deep SORT, and OpenCV.",
    tags: ["YOLOv8", "DeepSORT", "OpenCV", "PyTorch", "FastAPI"],
    icon: "eye",
    iconBg: "linear-gradient(135deg, rgba(56, 189, 248, 0.22), rgba(14, 165, 233, 0.05))",
    iconBorder: "rgba(56, 189, 248, 0.38)",
    iconColor: "#38bdf8",
    link: "https://github.com/AnikaJerin",
    actionText: "View case study",
    caseStudy: {
      eyebrow: "COMPUTER VISION · HIGHWAY POLICE",
      title: "AI-Driven Traffic Monitoring System",
      lead: "Led the development of a production-scale traffic monitoring and auto-fining system designed to reliably detect violations under complex real-world road conditions. Collaborated with international hardware and software vendors to integrate edge camera hardware, specialized sensors, and inference pipelines. Developed and optimized computer-vision pipelines for vehicle detection, multi-object tracking, speeding/wrong-way detection, and ANPR using YOLO, Deep SORT, OpenCV, and deep-learning models. Built backend inference and evidence-processing workflows, incorporating trajectory-based reasoning, confidence validation, and Bangladesh-specific traffic data to improve the reliability of automated violation detection.",
      role: "Software Engineer & Technical Lead",
      client: "Bangladesh Highway Police",
      tags: ["YOLOv8", "DeepSORT", "OpenCV", "PyTorch", "FastAPI", "Edge AI"],
      challenge: "The key challenge was achieving reliable violation and license-plate detection under dense traffic, occlusion, varying lighting/weather, and diverse real-world road conditions while minimizing false violations. Developed and optimized computer-vision pipelines for vehicle detection, multi-object tracking, speeding/wrong-way detection, and ANPR using YOLO, Deep SORT, OpenCV, and deep-learning models. Built backend inference and evidence-processing workflows and performed Bangladesh-specific data analysis, augmentation, model evaluation, and optimization to improve real-world detection reliability.",
      approach: "Led the development of a production-scale traffic monitoring system as a computer-vision and backend engineer. Collaborated with international vendors to integrate edge devices, high-speed camera sensors, and deployment pipelines. Developed and deployed CV components for speeding and wrong-way detection and ANPR, fine-tuned and optimized deep-learning models, and built backend services for real-time inference workflows. Performed EDA, data augmentation, and model evaluation on Bangladesh-specific traffic datasets to improve detection reliability under real-world conditions.",
      features: [
        {
          icon: "eye",
          title: "Real-Time Speed Measurement & Tracking",
          desc: "DeepSORT multi-vehicle tracking + optical homography computes ground-speed for every vehicle in frame across all lanes simultaneously."
        },
        {
          icon: "zap",
          title: "Fully Automated Digital Fine Generation",
          desc: "When a violation is confirmed, the system instantly reads the license plate, creates a timestamped penalty notice with video evidence, and dispatches it — no human review required."
        },
        {
          icon: "camera",
          title: "Bengali ANPR / License Plate OCR",
          desc: "Custom-trained OCR model reads Bangla-script number plates in rain, fog, night, and high-speed motion blur with 94%+ accuracy."
        },
        {
          icon: "shield",
          title: "Multi-Violation Detection Engine",
          desc: "Simultaneously detects speeding, wrong-way driving, illegal overtaking, and lane violations on live CCTV feeds across the Dhaka–Chittagong corridor."
        }
      ]
    }
  },
  {
    title: "Weather Forecasting & Archiving Platform",
    category: "INDUSTRY",
    badgeType: "industry",
    badgeText: "INDUSTRY",
    subCategory: "DATA PLATFORMS · BMD & WMO PLATFORM",
    desc: "Led core development for a web-based meteorological forecasting and archiving platform for the Bangladesh Meteorological Department, backed by the World Meteorological Organization (WMO) and funded by the World Bank. Processed, decoded, stored, and visualized SYNOP, METAR, TAF, and BUFR observations.",
    tags: ["Python", "BUFR / SYNOP", "Data Ingestion", "Plotly", "PostgreSQL"],
    icon: "cloud",
    iconBg: "linear-gradient(135deg, rgba(45, 212, 191, 0.22), rgba(20, 184, 166, 0.05))",
    iconBorder: "rgba(45, 212, 191, 0.38)",
    iconColor: "#2dd4bf",
    link: "https://github.com/AnikaJerin",
    actionText: "View case study",
    caseStudy: {
      eyebrow: "DATA PLATFORMS · BMD & WMO PLATFORM",
      title: "Weather Forecasting & Archiving Platform",
      lead: "Led core development of a web-based forecasting and archiving platform for the Bangladesh Meteorological Department, backed by the World Meteorological Organization (WMO) and funded by the World Bank, turning heterogeneous observations into operational data pipelines and interactive visualizations.",
      role: "Software Engineer & Technical Lead",
      client: "Bangladesh Meteorological Department (BMD) · Backed by WMO · Funded by World Bank",
      tags: ["Python", "BUFR / SYNOP / METAR", "PostgreSQL / PostGIS", "Plotly", "Leaflet"],
      challenge: "Operational forecasting depends on observations arriving in varied aviation and meteorological formats. The platform needed reliable decoding, validation, storage, and accessible analysis across both current and historical data.",
      approach: "Built Python data-processing components to collect, decode, process, and store SYNOP, METAR, TAF, and BUFR data, then added analysis and visualization workflows for forecasting and long-term archiving.",
      features: [
        {
          icon: "cloud",
          title: "Binary Meteorological Decoders (BUFR/SYNOP)",
          desc: "Processing components that convert meteorological observations into structured records for downstream analysis."
        },
        {
          icon: "database",
          title: "High-Volume Spatial Archiving",
          desc: "Historical storage workflows for retaining and retrieving meteorological observations."
        },
        {
          icon: "globe",
          title: "Interactive Forecasting Visualizations",
          desc: "Plotly- and Leaflet-based views that support exploration of processed weather data."
        },
        {
          icon: "zap",
          title: "Operational Data Analysis",
          desc: "Analysis workflows designed to support routine forecasting and archival use."
        }
      ]
    }
  },
  {
    title: "HypoTrace",
    category: "PERSONAL",
    badgeType: "personal",
    badgeText: "PERSONAL",
    subCategory: "DEVELOPER TOOL · AI LEARNING COACH",
    desc: "A local-first AI learning coach for VS Code that turns completed coding runs into privacy-filtered learning evidence, helping developers spot recurring error patterns instead of only receiving fixes.",
    tags: ["TypeScript", "Python", "VS Code Extension", "Local SQLite", "Multi-Agent AI"],
    icon: "search",
    iconBg: "linear-gradient(135deg, rgba(52, 211, 153, 0.22), rgba(16, 185, 129, 0.05))",
    iconBorder: "rgba(52, 211, 153, 0.38)",
    iconColor: "#34d399",
    link: "https://github.com/AnikaJerin/HypoTrace",
    actionText: "Explore repository",
    caseStudy: {
      eyebrow: "DEVELOPER TOOL · AI LEARNING COACH",
      title: "HypoTrace",
      lead: "A local-first VS Code learning coach that turns completed runs into privacy-filtered evidence, pattern forecasts, and concise coaching prompts.",
      role: "Owner & Developer",
      client: "Open Source Tool (GitHub: AnikaJerin/HypoTrace)",
      tags: ["TypeScript", "Python", "VS Code Extension", "Local SQLite", "Multi-Agent AI"],
      challenge: "Developers frequently repeat cognitive errors and debugging mistakes, yet existing AI assistants simply write code for them without helping them identify root misconceptions or protecting code confidentiality.",
      approach: "Built a VS Code extension with a local SQLite evidence store. It records privacy-filtered outcomes rather than raw source code, then uses Agent A/B reasoning and a Thompson-sampling policy to select evidence-based coaching checks.",
      features: [
        {
          icon: "search",
          title: "Multi-Agent Reflection (Agent A & B)",
          desc: "Agent A proposes possible causes; Agent B records counterevidence that could change the explanation."
        },
        {
          icon: "database",
          title: "100% Local-First SQLite Storage",
          desc: "Stores semantic outcomes, error signatures, and recovery evidence locally in SQLite; raw source code and terminal history are not stored in the learning database."
        },
        {
          icon: "shield",
          title: "Privacy-Preserving Semantic Masking",
          desc: "Filters private filenames and sensitive categories before storing outcomes, keeping the learning record focused on semantic run results."
        },
        {
          icon: "zap",
          title: "Thompson Sampling Insight Optimization",
          desc: "A Thompson-sampling policy selects a coaching check from previously measured interventions for a recurring signature."
        }
      ]
    }
  },
  {
    title: "GSP-RenderX",
    category: "PERSONAL",
    badgeType: "personal",
    badgeText: "PERSONAL",
    subCategory: "3D ENGINE · GAUSSIAN SPLATTING",
    desc: "A web-based 3D engine that replaces heavy STL assets with a custom compressed GSP format. Leverages Edge-Aware Gaussian Splatting and Three.js to map particles to geometric constraints for CAD-quality visuals and ultra-lightweight real-time rendering.",
    tags: ["Three.js", "Gaussian Splatting", "WebGL", "3D Engine", "JavaScript"],
    icon: "box",
    iconBg: "linear-gradient(135deg, rgba(244, 114, 182, 0.22), rgba(219, 39, 119, 0.05))",
    iconBorder: "rgba(244, 114, 182, 0.38)",
    iconColor: "#f472b6",
    link: "https://github.com/AnikaJerin/GSP-RenderX",
    actionText: "Explore repository",
    caseStudy: {
      eyebrow: "3D ENGINE · GAUSSIAN SPLATTING",
      title: "GSP-RenderX",
      lead: "A lightweight web-based 3D engine replacing heavy polygon STL meshes with an innovative compressed Gaussian Splat format.",
      role: "Owner & Developer",
      client: "Open Source Engine (GitHub: AnikaJerin/GSP-RenderX)",
      tags: ["Three.js", "Gaussian Splatting", "WebGL", "3D Shaders", "JavaScript"],
      challenge: "Loading high-resolution 3D CAD/STL assets on web browsers causes severe bandwidth choking, memory crashes on mobile devices, and poor rendering framerates.",
      approach: "Devised a custom compressed .gsp format and integrated Edge-Aware 3D Gaussian Splatting with Three.js/WebGL. Constrained splat radii to geometric boundary normals, preserving razor-sharp edges while eliminating triangle overhead.",
      features: [
        {
          icon: "box",
          title: "Custom .GSP Asset Format",
          desc: "Explores a compressed Gaussian-Splat representation as an alternative to heavyweight STL assets."
        },
        {
          icon: "cpu",
          title: "Edge-Aware Gaussian Splatting",
          desc: "Uses geometric constraints to preserve sharper boundaries during Gaussian-splat reconstruction."
        },
        {
          icon: "globe",
          title: "Three.js Rendering Pipeline",
          desc: "Brings the representation into a browser-based 3D rendering workflow using Three.js."
        },
        {
          icon: "layers",
          title: "Mesh-to-Splat Exploration",
          desc: "Investigates conversion of mesh geometry into an optimized splat-based representation for web rendering."
        }
      ]
    }
  },
  {
    title: "Netis Installer Incentive & Rewards Ecosystem",
    category: "INDUSTRY",
    badgeType: "industry",
    badgeText: "INDUSTRY",
    subCategory: "FINTECH & REWARDS · NETIS BANGLADESH",
    desc: "Architected and built the administrative web portal alongside the RESTful APIs powering the Netis Reward mobile ecosystem. The platform automates incentive management, tracking performance and processing cash rewards (via bKash and Nagad) for network installers across Bangladesh.",
    tags: ["Python", "REST APIs", "bKash / Nagad MFS", "Admin Portal", "PostgreSQL"],
    icon: "award",
    iconBg: "linear-gradient(135deg, rgba(234, 179, 8, 0.22), rgba(202, 138, 4, 0.05))",
    iconBorder: "rgba(234, 179, 8, 0.38)",
    iconColor: "#eab308",
    link: "https://github.com/AnikaJerin",
    actionText: "View case study",
    caseStudy: {
      eyebrow: "FINTECH & REWARDS · NETIS BANGLADESH",
      title: "Netis Installer Incentive & Rewards Ecosystem",
      lead: "Architected the central administrative web portal and high-availability RESTful APIs driving the nationwide Netis Reward mobile ecosystem.",
      role: "Software Engineer & Technical Lead",
      client: "Authorized Sole Distributor of Netis Networking Products of Smart Technologies",
      tags: ["Python", "RESTful APIs", "bKash & Nagad MFS", "Admin Portal", "PostgreSQL"],
      challenge: "Tracking sales and incentive claims for thousands of independent internet equipment installers across Bangladesh was manual, prone to fraud, and suffered from slow cash disbursements.",
      approach: "Designed a secure administrative portal with multi-level approval workflows and built resilient microservice APIs connecting the Netis mobile app to automated mobile financial services (bKash, Nagad).",
      features: [
        {
          icon: "award",
          title: "Automated Point-to-Cash Ledger",
          desc: "Verifies product serial numbers and instantly credits reward points upon verified router/switch installations."
        },
        {
          icon: "zap",
          title: "Instant MFS Integration (bKash & Nagad)",
          desc: "Direct payout gateway executing real-time reward cashouts directly to technicians' mobile wallets."
        },
        {
          icon: "shield",
          title: "Anti-Fraud & Duplicate Serial Detection",
          desc: "Cryptographic QR barcode verification preventing double claims and counterfeit device registration."
        },
        {
          icon: "globe",
          title: "Executive Management Portal",
          desc: "Real-time analytics dashboard tracking territory sales performance, technician leaderboards, and payout reconciliation."
        }
      ]
    }
  },
  {
    title: "USL Helpdesk & WhatsApp Ticketing Automation",
    category: "INDUSTRY",
    badgeType: "industry",
    badgeText: "INDUSTRY",
    subCategory: "ODOO ERP · WHATSAPP AUTOMATION",
    desc: "Built a custom Odoo support ticketing system connected directly to WhatsApp. When team members or customers send messages with specific subject lines in a WhatsApp group, the system instantly converts them into organized support tickets inside Odoo, linking chat histories, customer profiles, and ticket statuses on one dashboard.",
    tags: ["Python", "Odoo", "WhatsApp API", "Ticketing Automation", "CRM"],
    icon: "chat",
    iconBg: "linear-gradient(135deg, rgba(34, 197, 94, 0.22), rgba(22, 163, 74, 0.05))",
    iconBorder: "rgba(34, 197, 94, 0.38)",
    iconColor: "#22c55e",
    link: "https://github.com/AnikaJerin",
    actionText: "View case study",
    caseStudy: {
      eyebrow: "ODOO ERP · WHATSAPP AUTOMATION",
      title: "USL Helpdesk & WhatsApp Ticketing Automation",
      lead: "Built a bi-directional WhatsApp-to-Odoo ticketing engine that parses group chat conversations and auto-creates structured helpdesk tickets.",
      role: "Software Engineer & Technical Lead",
      client: "Smart Tech Enterprise Technical Support Team",
      tags: ["Python", "Odoo ERP", "WhatsApp Cloud API", "Webhook Automation", "CRM"],
      challenge: "Corporate clients regularly submitted critical technical support requests in unstructured WhatsApp groups, resulting in dropped requests, missing SLAs, and manual copy-pasting into ERP.",
      approach: "Integrated the WhatsApp Business Cloud API with Odoo Helpdesk via Python webhooks. Programmed intelligent subject-line parsers that map incoming chat messages directly to customer partner records, priority levels, and ticket categories.",
      features: [
        {
          icon: "chat",
          title: "WhatsApp Webhook Listener & Ticket Creator",
          desc: "Listens for specific syntax and subject cues in WhatsApp groups to spin up formal support tickets instantly."
        },
        {
          icon: "users",
          title: "Bi-Directional Chat & Status Sync",
          desc: "Engineers' comments inside Odoo Helpdesk automatically post back updates to the client's WhatsApp group."
        },
        {
          icon: "database",
          title: "Unified Customer History & SLA Tracker",
          desc: "Consolidates multi-channel support histories, attachments, and resolution time tracking under unified CRM records."
        },
        {
          icon: "shield",
          title: "Automated Escalation & On-Call Alerts",
          desc: "Notifies team leads when high-priority tickets approach SLA breach thresholds without engineer assignment."
        }
      ]
    }
  },
  {
    title: "Smart Education Management System",
    category: "INDUSTRY",
    badgeType: "industry",
    badgeText: "INDUSTRY",
    subCategory: "EDTECH · SMART ACADEMY SCHOOL",
    desc: "Developed comprehensive school management software for Smart Academy School, automating student admissions, academic record management, fee collections, biometric attendance, and online examinations following SOLID design principles.",
    tags: ["Python", "Odoo / Django", "PostgreSQL", "EdTech", "SOLID Principles"],
    icon: "graduation",
    iconBg: "linear-gradient(135deg, rgba(129, 140, 248, 0.22), rgba(99, 102, 241, 0.05))",
    iconBorder: "rgba(129, 140, 248, 0.38)",
    iconColor: "#818cf8",
    link: "https://github.com/AnikaJerin",
    actionText: "View case study",
    caseStudy: {
      eyebrow: "EDTECH · SMART ACADEMY SCHOOL",
      title: "Smart Education Management System",
      lead: "Developed an end-to-end institutional management ERP automating student admissions, academic records, fee collections, biometric attendance, and online testing.",
      role: "Software Engineer & Technical Lead",
      client: "Smart Academy",
      tags: ["Python", "Django / Odoo", "PostgreSQL", "Biometric IoT", "SOLID Architecture"],
      challenge: "The school needed to replace disconnected, manual processes for admissions, student records, fee collection, attendance, and examinations with a reliable system that could support day-to-day academic administration.",
      approach: "Worked with the development team to design, build, and maintain efficient, reusable Python code for admissions, records, fee collection, attendance, and online examinations. Applied SOLID design principles, source control, build practices, bug tracking, and coding standards to keep the system maintainable.",
      features: [
        {
          icon: "graduation",
          title: "Admissions & Gradebook Automation",
          desc: "End-to-end digital enrollment, dynamic GPA/CGPA computation, and automated printable report card generation."
        },
        {
          icon: "calendar",
          title: "Biometric Attendance & Parent SMS Alerts",
          desc: "IoT biometric punch integration automatically dispatching SMS notifications to parents upon student arrival/absence."
        },
        {
          icon: "globe",
          title: "Fee Invoicing & Payment Gateway",
          desc: "Automated monthly tuition invoice generation with integrated online payment processing and dues tracking."
        },
        {
          icon: "cpu",
          title: "Online Examination & Quiz Portal",
          desc: "Timed online testing environment with auto-grading for objective exams and faculty review dashboards."
        }
      ]
    }
  },
  {
    title: "Cross-Modal Explanations of Alzheimer's Progression",
    category: "RESEARCH",
    badgeType: "research",
    badgeText: "RESEARCH",
    subCategory: "MULTIMODAL MEDICAL AI · PYTORCH",
    desc: "Proof-of-concept multimodal precision-health research fusing 3D MRI with cognitive (MMSE) and genetic (APOE) features to classify Alzheimer’s disease, mild cognitive impairment, and cognitively normal groups—with 3D Grad-CAM for model interpretation.",
    tags: ["PyTorch", "3D CNN", "Multimodal Fusion", "MRI", "Grad-CAM"],
    icon: "brain",
    iconBg: "linear-gradient(135deg, rgba(239, 68, 68, 0.22), rgba(220, 38, 38, 0.05))",
    iconBorder: "rgba(239, 68, 68, 0.38)",
    iconColor: "#f87171",
    link: "https://github.com/AnikaJerin/A-Study-on-Cross-Modal-Explanations-of-Alzheimer-s-Disease-Progression-Linking-MRI-Features-",
    actionText: "Explore research repo",
    caseStudy: {
      eyebrow: "MULTIMODAL MEDICAL AI · PYTORCH",
      title: "Cross-Modal Explanations of Alzheimer's Progression",
      lead: "A proof-of-concept multimodal precision-health study that links 3D MRI with cognitive (MMSE) and genetic (APOE) features to classify Alzheimer’s disease progression and make model reasoning more inspectable.",
      role: "Owner & Developer",
      client: "Independent Academic Research · Multimodal Precision Health",
      tags: ["PyTorch", "3D CNN", "MRI", "MMSE", "APOE", "Grad-CAM"],
      challenge: "MRI captures structural brain changes, while cognitive scores and genetic risk add complementary patient context. The challenge was to combine these heterogeneous modalities in one transparent classification workflow without treating any single modality as a complete disease narrative.",
      approach: "Built a PyTorch proof of concept with a 3D CNN MRI branch and a tabular branch for MMSE and APOE, then fused their learned representations for three-class AD/MCI/CN prediction. Added 3D Grad-CAM to inspect the MRI regions that influence a prediction and structured evaluation around held-out validation and test data.",
      features: [
        {
          icon: "brain",
          title: "3D MRI Representation Learning",
          desc: "Loads and preprocesses MRI volumes for a 3D CNN branch that learns imaging representations."
        },
        {
          icon: "database",
          title: "Cognitive & Genetic Context",
          desc: "Encodes MMSE and APOE values as tabular inputs alongside the imaging signal."
        },
        {
          icon: "layers",
          title: "Patient-Level Multimodal Fusion",
          desc: "Concatenates learned MRI and tabular representations for AD, MCI, and cognitively normal classification."
        },
        {
          icon: "chart",
          title: "Interpretability & Evaluation",
          desc: "Uses 3D Grad-CAM for visual explanation and tracks classification performance with held-out evaluation workflows."
        }
      ]
    }
  },
  {
    title: "Quantum-Enhanced Graph Learning",
    category: "RESEARCH",
    badgeType: "research",
    badgeText: "RESEARCH",
    subCategory: "QUANTUM ML · MOLECULAR DESIGN",
    desc: "Built a hybrid classical-quantum pipeline where a GNN molecular encoder learns structural representations and a variational quantum head predicts electronic bandgap (HOMO-LUMO gap) and toxicity risk for biomaterial design.",
    tags: ["GNN", "Quantum ML", "Molecular AI", "PennyLane", "PyTorch"],
    icon: "atom",
    iconBg: "linear-gradient(135deg, rgba(147, 51, 234, 0.22), rgba(126, 34, 206, 0.05))",
    iconBorder: "rgba(147, 51, 234, 0.38)",
    iconColor: "#a855f7",
    link: "https://github.com/AnikaJerin/Quantum-Enhanced-Graph-Learning-for-Molecular-Design-in-Biomaterials",
    actionText: "Explore research repo",
    caseStudy: {
      eyebrow: "QUANTUM ML · MOLECULAR DESIGN",
      title: "Quantum-Enhanced Graph Learning",
      lead: "Built a hybrid classical-quantum machine learning pipeline predicting molecular electronic bandgaps (HOMO-LUMO) and toxicity for novel biomaterials.",
      role: "Owner & Developer",
      client: "Academic Research (GitHub: AnikaJerin/Quantum-Enhanced-Graph-Learning...)",
      tags: ["GNN", "Quantum Machine Learning", "PennyLane", "PyTorch", "Molecular AI"],
      challenge: "The MVP explores whether a quantum variational layer can complement graph-derived molecular representations for joint property prediction.",
      approach: "Built a hybrid predictive pipeline: a GNN encodes molecular structure and a variational quantum head targets HOMO-LUMO gap regression and toxicity-risk classification. Conditional generation hooks are intentionally future work.",
      features: [
        {
          icon: "atom",
          title: "Message Passing Molecular GNN Encoder",
          desc: "Extracts atom-level and bond-level representations from SMILES molecular graphs."
        },
        {
          icon: "cpu",
          title: "Parameterized Variational Quantum Head",
          desc: "Encodes GNN graph embeddings into qubit rotation states for quantum interference processing."
        },
        {
          icon: "chart",
          title: "HOMO-LUMO Gap & Bandgap Prediction",
          desc: "Targets HOMO-LUMO gap prediction as a proxy for electronic bandgap in the MVP."
        },
        {
          icon: "shield",
          title: "Toxicity-Risk Classification",
          desc: "Targets toxicity-risk classification alongside the regression objective."
        }
      ]
    }
  },
  {
    title: "Real-Time Face Recognition + Odoo",
    category: "PERSONAL",
    badgeType: "personal",
    badgeText: "PERSONAL",
    subCategory: "COMPUTER VISION · BIOMETRICS & ERP",
    desc: "Real-time face recognition system built with Python, OpenCV, and Flask that integrates with Odoo employee attendance workflows, detecting and verifying faces via webcam to automate contactless attendance logging.",
    tags: ["OpenCV", "Flask", "Odoo", "Python", "Biometrics"],
    icon: "face",
    iconBg: "linear-gradient(135deg, rgba(16, 185, 129, 0.22), rgba(5, 150, 105, 0.05))",
    iconBorder: "rgba(16, 185, 129, 0.38)",
    iconColor: "#34d399",
    link: "https://github.com/AnikaJerin/Face-Recognition-OpenCV",
    actionText: "Explore repository",
    caseStudy: {
      eyebrow: "COMPUTER VISION · BIOMETRICS & ERP",
      title: "Real-Time Face Recognition + Odoo",
      lead: "A Python computer-vision prototype that connects webcam-based face recognition with Odoo attendance workflows.",
      role: "Owner & Developer",
      client: "Open Source Project (GitHub: AnikaJerin/Face-Recognition-OpenCV)",
      tags: ["Python", "OpenCV", "Flask", "Odoo XML-RPC", "Biometrics"],
      challenge: "Physical fingerprint scanners in enterprise offices cause bottlenecks at peak entry hours and present hygiene concerns during outbreaks.",
      approach: "Built a Python, OpenCV, and Flask application that detects and recognizes faces from a webcam, then connects recognition events to Odoo attendance workflows.",
      features: [
        {
          icon: "face",
          title: "Live Webcam Recognition",
          desc: "Uses a webcam feed to detect and recognize faces in a real-time prototype workflow."
        },
        {
          icon: "zap",
          title: "Direct Odoo XML-RPC Attendance Sync",
          desc: "Connects verified recognition events to Odoo employee attendance workflows."
        },
        {
          icon: "shield",
          title: "Contactless Attendance Prototype",
          desc: "Demonstrates how computer vision can reduce manual attendance logging in an ERP-connected workflow."
        },
        {
          icon: "users",
          title: "Flask Application Layer",
          desc: "Uses Flask to expose the computer-vision workflow as an application component."
        }
      ]
    }
  },
  {
    title: "YouTube AI Q&A Chrome Extension",
    category: "PERSONAL",
    badgeType: "personal",
    badgeText: "PERSONAL",
    subCategory: "LLM APPLICATION · BROWSER EXTENSION",
    desc: "An intelligent Chrome extension that extracts YouTube video transcripts in real time, allowing users to ask natural-language questions and receive contextual AI answers directly on the video playback interface.",
    tags: ["LLM", "Chrome Extension", "Python", "JavaScript"],
    icon: "video",
    iconBg: "linear-gradient(135deg, rgba(239, 68, 68, 0.22), rgba(185, 28, 28, 0.05))",
    iconBorder: "rgba(239, 68, 68, 0.38)",
    iconColor: "#f87171",
    link: "https://github.com/AnikaJerin/ChaGPT-Extension-for-Youtube",
    actionText: "Explore repository",
    caseStudy: {
      eyebrow: "LLM APPLICATION · BROWSER EXTENSION",
      title: "YouTube AI Q&A Chrome Extension",
      lead: "A Chrome extension prototype that lets viewers ask natural-language questions about a YouTube video through a custom chat interface.",
      role: "Owner & Developer",
      client: "Open Source Project (GitHub: AnikaJerin/ChaGPT-Extension-for-Youtube)",
      tags: ["Chrome Extension", "JavaScript", "Python", "LLMs", "NLP"],
      challenge: "Long educational lectures and technical video tutorials require significant time to find specific explanations or code snippets.",
      approach: "Built a browser extension with JavaScript content and popup components plus a Python backend prototype. The project uses a video identifier and transcript context to support question answering on the YouTube page.",
      features: [
        {
          icon: "video",
          title: "In-Situ Video Transcript Extraction",
          desc: "Uses video and transcript context to ground questions in the current YouTube session."
        },
        {
          icon: "chat",
          title: "Contextual Natural Language Q&A",
          desc: "Enables viewers to ask questions about specific concepts and receive grounded explanations."
        },
        {
          icon: "zap",
          title: "Custom In-Page Chat Interface",
          desc: "Adds a focused Q&A experience alongside the video rather than requiring users to leave YouTube."
        },
        {
          icon: "globe",
          title: "Extension + Backend Prototype",
          desc: "Separates browser UI, content scripts, and backend experimentation for a clear full-stack learning project."
        }
      ]
    }
  },
  {
    title: "GeoMap3D Python Library",
    category: "PERSONAL",
    badgeType: "personal",
    badgeText: "PERSONAL",
    subCategory: "OPEN SOURCE · 3D GEOSPATIAL",
    desc: "A declarative Python library that enables generating and exporting interactive 3D geographic maps without requiring client-side JavaScript, frontend frameworks, or GIS software.",
    tags: ["Python", "3D Visualization", "Open Source", "Geospatial"],
    icon: "globe",
    iconBg: "linear-gradient(135deg, rgba(14, 165, 233, 0.22), rgba(2, 132, 199, 0.05))",
    iconBorder: "rgba(14, 165, 233, 0.38)",
    iconColor: "#38bdf8",
    link: "https://github.com/AnikaJerin/geomap3D",
    actionText: "Explore repository",
    caseStudy: {
      eyebrow: "OPEN SOURCE · 3D GEOSPATIAL",
      title: "GeoMap3D Python Library",
      lead: "A declarative Python library that generates self-contained interactive 3D geographic map views without requiring users to write frontend JavaScript.",
      role: "Owner & Developer",
      client: "Open Source Python Package (GitHub: AnikaJerin/geomap3D)",
      tags: ["Python", "3D Geospatial", "Three.js", "HTML Export", "Open Source"],
      challenge: "Creating an interactive 3D map often forces data practitioners to move into frontend tooling. The library explores a simpler Python-first API for geographic shapes and surfaces.",
      approach: "Built a Python API that accepts polygon bars and surface points, projects them around their geographic bounds, and writes a self-contained HTML viewer backed by bundled Three.js assets.",
      features: [
        {
          icon: "globe",
          title: "Python-First Map API",
          desc: "Adds geographic bars and surfaces from Python without requiring users to author client-side JavaScript."
        },
        {
          icon: "layers",
          title: "Polygon Bars & Surface Layers",
          desc: "Renders projected polygon bars and 3D surface-point layers in the generated viewer."
        },
        {
          icon: "box",
          title: "Standalone HTML Export",
          desc: "Writes a portable HTML viewer with the map configuration embedded for easy sharing."
        },
        {
          icon: "chart",
          title: "Bounds-Aware Projection",
          desc: "Calculates a map center and scale from the submitted geographic coordinates before rendering."
        }
      ]
    }
  },
  {
    title: "WebSocket Real-Time Chat Platform",
    category: "PERSONAL",
    badgeType: "personal",
    badgeText: "PERSONAL",
    subCategory: "FULL STACK · REAL-TIME WEBSOCKETS",
    desc: "A responsive, event-driven chat platform combining Flask, React, and Socket.IO for low-latency bidirectional socket communications, persistent chat rooms, and active participant presence.",
    tags: ["React", "Flask", "WebSocket", "Socket.IO"],
    icon: "chat",
    iconBg: "linear-gradient(135deg, rgba(168, 85, 247, 0.22), rgba(126, 34, 206, 0.05))",
    iconBorder: "rgba(168, 85, 247, 0.38)",
    iconColor: "#c084fc",
    link: "https://github.com/AnikaJerin/WebSocket-Chat-Room-Application",
    actionText: "Explore repository",
    caseStudy: {
      eyebrow: "FULL STACK · REAL-TIME WEBSOCKETS",
      title: "WebSocket Real-Time Chat Platform",
      lead: "A full-stack chat-room prototype demonstrating browser-to-server messaging with Flask-SocketIO and a React client.",
      role: "Owner & Developer",
      client: "Open Source Project (GitHub: AnikaJerin/WebSocket-Chat-Room-Application)",
      tags: ["React", "Flask", "WebSocket", "Socket.IO", "Event-Driven"],
      challenge: "The project explores the core event model behind real-time web communication: accepting messages from one client and broadcasting them to connected participants.",
      approach: "Built a Flask application with Flask-SocketIO and permissive CORS configuration; its message event handler broadcasts received messages to connected clients. The repository pairs this backend with a React chat-room application.",
      features: [
        {
          icon: "chat",
          title: "Broadcast Message Events",
          desc: "Receives a Socket.IO message event and broadcasts it to connected chat participants."
        },
        {
          icon: "users",
          title: "Flask-SocketIO Backend",
          desc: "Demonstrates a compact Python real-time backend with a dedicated Socket.IO server."
        },
        {
          icon: "zap",
          title: "React Chat Client",
          desc: "Pairs the socket backend with a React-based chat-room interface."
        },
        {
          icon: "shield",
          title: "CORS-Enabled Development Setup",
          desc: "Configures the backend for browser-client communication during local development."
        }
      ]
    }
  },
  {
    title: "AI Desktop Voice Assistant",
    category: "PERSONAL",
    badgeType: "personal",
    badgeText: "PERSONAL",
    subCategory: "VOICE AI · DESKTOP AUTOMATION",
    desc: "A Python desktop application utilizing speech recognition to automate routine computer operations including browser searches, media playback, application launches, and email drafting via voice commands.",
    tags: ["Python", "Speech Recognition", "Voice AI", "Automation"],
    icon: "mic",
    iconBg: "linear-gradient(135deg, rgba(245, 158, 11, 0.22), rgba(217, 119, 6, 0.05))",
    iconBorder: "rgba(245, 158, 11, 0.38)",
    iconColor: "#fbbf24",
    link: "https://github.com/AnikaJerin/AI-Desktop-Assistant",
    actionText: "Explore repository",
    caseStudy: {
      eyebrow: "VOICE AI · DESKTOP AUTOMATION",
      title: "AI Desktop Voice Assistant",
      lead: "A Python voice-assistant project that uses speech recognition to open websites, play local music, and support email tasks through spoken commands.",
      role: "Owner & Developer",
      client: "Open Source Project (GitHub: AnikaJerin/AI-Desktop-Assistant)",
      tags: ["Python", "Speech Recognition", "Desktop Automation", "Voice Commands"],
      challenge: "Navigating repetitive desktop tasks manually (opening apps, searching documentation, controlling media) slows down developer workflows.",
      approach: "Built a Python application around speech recognition and command routing to connect spoken requests with browser access, music playback, and email-related actions.",
      features: [
        {
          icon: "mic",
          title: "Speech Recognition & Intent Parser",
          desc: "Listens for spoken commands and routes recognized requests to the matching application action."
        },
        {
          icon: "zap",
          title: "Website Shortcuts",
          desc: "Opens frequently used destinations such as Google, YouTube, GitHub, and Stack Overflow by voice command."
        },
        {
          icon: "globe",
          title: "Local Music Playback",
          desc: "Connects a voice command to music playback from the desktop."
        },
        {
          icon: "mail",
          title: "Email Commands",
          desc: "Includes email-related voice commands as part of the desktop automation workflow."
        }
      ]
    }
  },
  {
    title: "Smarter Stock",
    category: "INDUSTRY",
    badgeType: "industry",
    badgeText: "INDUSTRY",
    subCategory: "FINANCIAL AI · TIME-SERIES FORECASTING",
    desc: "Developed a predictive stock analytics platform that processes, cleans, and aggregates high-volume market datasets to identify trends and guide financial decision-making. Developed deep learning pipelines using LSTM models to analyze historic time-series data and generate accurate stock price forecasts.",
    tags: ["Python", "LSTM", "Time-Series", "Deep Learning", "Financial Analytics"],
    icon: "chart",
    iconBg: "linear-gradient(135deg, rgba(16, 185, 129, 0.22), rgba(5, 150, 105, 0.05))",
    iconBorder: "rgba(16, 185, 129, 0.38)",
    iconColor: "#34d399",
    link: "https://github.com/AnikaJerin",
    actionText: "View case study",
    caseStudy: {
      eyebrow: "FINANCIAL AI · TIME-SERIES FORECASTING",
      title: "Smarter Stock",
      lead: "Developed a predictive stock analytics platform processing large-scale time-series financial datasets to identify market trends and forecast prices using LSTM models.",
      role: "Software Engineer & Technical Lead",
      client: "Ecosoftbd — Capital Market Analytics",
      tags: ["Python", "LSTM Recurrent Networks", "Time-Series Analysis", "Financial Modeling", "Pandas"],
      challenge: "Financial market data contains high volatility, non-linear dependencies, and noisy transaction feeds that conventional statistical models fail to forecast accurately.",
      approach: "Processed, cleaned, and aggregated large-scale time-series market data feeds. Built deep learning pipelines utilizing Long Short-Term Memory (LSTM) recurrent neural networks to capture multi-horizon price patterns.",
      features: [
        {
          icon: "chart",
          title: "Large-Scale Time-Series Data Aggregator",
          desc: "High-throughput cleaning, normalization, and aggregation of historical capital market ticks."
        },
        {
          icon: "cpu",
          title: "Deep LSTM Predictive Modeling",
          desc: "Multi-layer LSTM architectures trained to predict moving averages, support/resistance, and price trends."
        },
        {
          icon: "layers",
          title: "Technical Indicator Feature Engineering",
          desc: "Automated calculation of RSI, MACD, Bollinger Bands, and volume-weighted indicators as input features."
        },
        {
          icon: "shield",
          title: "Decision-Support Trend Analytics",
          desc: "Generates risk-adjusted trend confidence scores to guide financial analysts and traders."
        }
      ]
    }
  }
];

/* Keep the selected-project sequence intentional without changing project data. */
const orderedProjects = [...projects].sort((a, b) => {
  const placement = {
    "Cross-Modal Explanations of Alzheimer's Progression": 4,
    "GSP-RenderX": 5,
    "HypoTrace": 6,
  };
  return (placement[a.title] ?? projects.indexOf(a)) - (placement[b.title] ?? projects.indexOf(b));
});

function ProjectBadge({ type, label }) {
  if (type === "industry") {
    return (
      <span className="project-badge badge-industry">
        <Building2 size={11} /> {label || "INDUSTRY"}
      </span>
    );
  }
  if (type === "research") {
    return (
      <span className="project-badge badge-research">
        <BrainCircuit size={11} /> {label || "RESEARCH"}
      </span>
    );
  }
  return (
    <span className="project-badge badge-personal">
      <Sparkles size={11} /> {label || "PERSONAL"}
    </span>
  );
}

function ProjectCardIcon({ icon }) {
  const props = { size: 24, strokeWidth: 2 };
  switch (icon) {
    case "briefcase": return <Briefcase {...props} />;
    case "cpu": return <Cpu {...props} />;
    case "eye": return <Eye {...props} />;
    case "cloud": return <CloudSun {...props} />;
    case "search": return <Search {...props} />;
    case "box": return <Box {...props} />;
    case "graduation": return <GraduationCap {...props} />;
    case "brain": return <BrainCircuit {...props} />;
    case "atom": return <Atom {...props} />;
    case "face": return <ScanFace {...props} />;
    case "video": return <Video {...props} />;
    case "globe": return <Globe {...props} />;
    case "chat": return <MessageSquare {...props} />;
    case "award": return <Award {...props} />;
    case "chart": return <BarChart3 {...props} />;
    case "mic": return <Mic {...props} />;
    default: return <Code2 {...props} />;
  }
}

function CaseStudyFeatureIcon({ icon }) {
  const props = { size: 18, strokeWidth: 2 };
  switch (icon) {
    case "calendar": return <CalendarDays {...props} />;
    case "users": return <Building2 {...props} />;
    case "globe": return <Globe {...props} />;
    case "building": return <Building2 {...props} />;
    case "cpu": return <Cpu {...props} />;
    case "layers": return <Code2 {...props} />;
    case "chart": return <BarChart3 {...props} />;
    case "shield": return <CircleCheckBig {...props} />;
    case "eye": return <Eye {...props} />;
    case "camera": return <ScanFace {...props} />;
    case "zap": return <Sparkles {...props} />;
    case "cloud": return <CloudSun {...props} />;
    case "database": return <Terminal {...props} />;
    case "search": return <Search {...props} />;
    case "box": return <Box {...props} />;
    case "award": return <Award {...props} />;
    case "chat": return <MessageSquare {...props} />;
    case "graduation": return <GraduationCap {...props} />;
    case "brain": return <BrainCircuit {...props} />;
    case "atom": return <Atom {...props} />;
    case "face": return <ScanFace {...props} />;
    case "video": return <Video {...props} />;
    case "mic": return <Mic {...props} />;
    case "mail": return <Mail {...props} />;
    default: return <Sparkles {...props} />;
  }
}

function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [onClose]);

  if (!project) return null;
  const cs = project.caseStudy || {
    eyebrow: project.subCategory,
    title: project.title,
    lead: project.desc,
    role: "Software Engineer",
    client: "Internal / Open Source",
    tags: project.tags,
    challenge: "Developing a robust and scalable architecture meeting demanding real-time operational requirements.",
    approach: "Designed modular pipelines using clean architecture principles, state-of-the-art models, and high-performance backend systems.",
    features: [
      { icon: "cpu", title: "Core System Engine", desc: project.desc },
      { icon: "globe", title: "Scalable Integration", desc: "Seamless interoperability and robust API protocols." }
    ]
  };

  return (
    <div className="case-study-overlay" onClick={onClose}>
      <div className="case-study-modal" onClick={(e) => e.stopPropagation()}>
        {/* Top Control Bar */}
        <div className="case-study-topbar">
          <button className="cs-back-btn" onClick={onClose}>
            <ArrowLeft size={16} />
            <span>Back to Projects</span>
          </button>
          <div className="cs-topbar-right">
            <ProjectBadge type={project.badgeType} label={project.badgeText} />
            <button className="cs-close-btn" onClick={onClose} aria-label="Close Case Study">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Hero Eyebrow & Title */}
        <div className="case-study-header">
          <div className="cs-eyebrow">
            <span className="cs-eyebrow-dot" />
            <span>{cs.eyebrow}</span>
          </div>
          <h1 className="case-study-title">{cs.title}</h1>
          <p className="case-study-lead">{cs.lead}</p>
          {project.highlights && (
            <ul className="case-study-highlights" aria-label="Project highlights">
              {project.highlights.map(({ label, text }) => (
                <li key={label}><strong>{label}</strong><span>{text}</span></li>
              ))}
            </ul>
          )}
        </div>

        {/* Key Metadata Row */}
        <div className="case-study-meta-row">
          <div className="cs-meta-item">
            <span className="cs-meta-label">ROLE</span>
            <span className="cs-meta-val">{cs.role}</span>
          </div>
          <div className="cs-meta-divider" />
          <div className="cs-meta-item">
            <span className="cs-meta-label">CLIENT</span>
            <span className="cs-meta-val">{cs.client}</span>
          </div>
        </div>

        {/* Tags Bar */}
        <div className="case-study-tags-bar">
          {cs.tags.map((tag) => (
            <span key={tag} className="cs-tag-pill">{tag}</span>
          ))}
        </div>

        {/* 01 & 02 Two Column Section */}
        <div className="case-study-two-col">
          <div className="cs-col-block">
            <div className="cs-col-header">01 — THE CHALLENGE</div>
            <p className="cs-col-text">{cs.challenge}</p>
          </div>
          <div className="cs-col-block">
            <div className="cs-col-header">02 — MY ROLE & APPROACH</div>
            <p className="cs-col-text">{cs.approach}</p>
          </div>
        </div>

        {/* 03 — WHAT WAS BUILT */}
        <div className="case-study-built-section">
          <div className="cs-built-eyebrow">{cs.builtHeading || "03 — WHAT WAS BUILT"}</div>
          <div className="cs-features-grid">
            {cs.features.map((feat, idx) => (
              <div key={idx} className="cs-feature-card">
                <div className="cs-feature-icon-box">
                  <CaseStudyFeatureIcon icon={feat.icon} />
                </div>
                <div className="cs-feature-info">
                  <h4 className="cs-feature-title">{feat.title}</h4>
                  <p className="cs-feature-desc">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="case-study-footer">
          <div className="cs-footer-left">
            {project.link && (
              <a
                className="cs-btn cs-btn-primary"
                href={project.link}
                target="_blank"
                rel="noreferrer"
              >
                <span>{project.actionText ? `${project.actionText} on GitHub` : "Open GitHub Repository"}</span>
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
          <button className="cs-btn cs-btn-secondary" onClick={onClose}>
            Back to Projects
          </button>
        </div>
      </div>
    </div>
  );
}

const experience = [
  {
    period: "Dec 2020 — Oct 2025",
    role: "Software Engineer",
    company: "Smart Technologies BD. Ltd.",
    location: "West Kafrul, Dhaka, Bangladesh",
    points: [
      "Built production AI, data-platform, and enterprise software for public-sector and commercial clients.",
      "Delivered computer-vision workflows, meteorological data pipelines, and Python/Odoo integrations."
    ]
  },
  {
    period: "Sept 2020 — Nov 2020",
    role: "Software Engineer",
    company: "Smarter Stock — Ecosoftbd",
    location: "Dhaka, Bangladesh",
    points: [
      "Built data-processing and predictive-analytics workflows for financial time-series data."
    ]
  }
];

const skills = [
  ["Languages", "Python · C++ · JavaScript / TypeScript · Java · SQL · C"],
  ["Web Technologies", "Next.js · React.js · Node.js · Flask · Express.js"],
  ["Databases", "PostgreSQL · MySQL · MongoDB"],
  ["DevOps & Version Control", "Git · GitHub · AWS (EC2)"],
  ["API", "REST API · FastAPI"],
];

const SKILL_ITEMS = [
  { name: "PyTorch", category: "AI / ML", color: "#EE4C2C", icon: "pytorch" },
  { name: "TensorFlow", category: "AI / ML", color: "#FF6F00", icon: "tensorflow" },
  { name: "Keras", category: "AI / ML", color: "#D00000", icon: "keras" },
  { name: "Scikit-learn", category: "AI / ML", color: "#F7931E", icon: "scikitlearn" },
  { name: "OpenCV", category: "AI / ML", color: "#5C3EE8", icon: "opencv" },
  { name: "YOLO", category: "AI / ML", color: "#00F0FF", icon: "yolo" },
  { name: "CNN", category: "AI / ML", color: "#A855F7", icon: "cnn" },
  { name: "LSTM", category: "AI / ML", color: "#EC4899", icon: "lstm" },
  { name: "Vision Transformers", category: "AI / ML", color: "#3B82F6", icon: "vit" },
  { name: "GNN", category: "AI / ML", color: "#10B981", icon: "gnn" },
  { name: "Python", category: "Programming", color: "#3776AB", icon: "python" },
  { name: "C++", category: "Programming", color: "#00599C", icon: "cpp" },
  { name: "C", category: "Programming", color: "#A8B9CC", icon: "c" },
  { name: "Go", category: "Programming", color: "#00ADD8", icon: "go" },
  { name: "MATLAB", category: "Programming", color: "#E11D48", icon: "matlab" },
  { name: "SQL", category: "Programming", color: "#336791", icon: "sql" },
  { name: "JavaScript", category: "Programming", color: "#F7DF1E", icon: "javascript" },
  { name: "FastAPI", category: "Backend", color: "#059669", icon: "fastapi" },
  { name: "Flask", category: "Backend", color: "#E2E8F0", icon: "flask" },
  { name: "Django", category: "Backend", color: "#10B981", icon: "django" },
  { name: "Odoo", category: "Backend", color: "#714B67", icon: "odoo" },
  { name: "REST APIs", category: "Backend", color: "#06B6D4", icon: "rest" },
  { name: "PostgreSQL", category: "Backend", color: "#4169E1", icon: "postgresql" },
  { name: "React", category: "Frontend / Data", color: "#61DAFB", icon: "react" },
  { name: "Three.js", category: "Frontend / Data", color: "#FFFFFF", icon: "threejs" },
  { name: "Next.js", category: "Frontend / Data", color: "#E2E8F0", icon: "nextjs" },
  { name: "HTML", category: "Frontend / Data", color: "#E34F26", icon: "html" },
  { name: "CSS", category: "Frontend / Data", color: "#1572B6", icon: "css" },
  { name: "Plotly", category: "Frontend / Data", color: "#818CF8", icon: "plotly" },
  { name: "Folium", category: "Frontend / Data", color: "#41B883", icon: "folium" },
  { name: "Leaflet", category: "Frontend / Data", color: "#199900", icon: "leaflet" },
  { name: "Git", category: "Engineering", color: "#F05032", icon: "git" },
  { name: "GitHub", category: "Engineering", color: "#FFFFFF", icon: "github" },
  { name: "Linux", category: "Engineering", color: "#FCC624", icon: "linux" },
  { name: "Postman", category: "Engineering", color: "#FF6C37", icon: "postman" },
  { name: "Jupyter", category: "Engineering", color: "#F37626", icon: "jupyter" },
  { name: "NumPy", category: "Engineering", color: "#4DABCF", icon: "numpy" },
  { name: "Pandas", category: "Engineering", color: "#A855F7", icon: "pandas" },
];

function SkillIcon({ type, color }) {
  switch (type) {
    case "python":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09z"/></svg>;
    case "pytorch":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M14.936 2.036a.48.48 0 0 0-.672.048l-4.992 5.616a.48.48 0 0 0 .048.672.48.48 0 0 0 .672-.048l4.992-5.616a.48.48 0 0 0-.048-.672zM12 0a12 12 0 1 0 12 12A12.014 12.014 0 0 0 12 0zm.048 4.32a.48.48 0 0 1 .336.144l4.992 4.992a.48.48 0 0 1-.672.672l-4.992-4.992a.48.48 0 0 1 .336-.816zm-3.6 4.32a3.84 3.84 0 1 1-3.84 3.84 3.84 3.84 0 0 1 3.84-3.84zm0 1.44a2.4 2.4 0 1 0 2.4 2.4 2.4 2.4 0 0 0-2.4-2.4z"/></svg>;
    case "tensorflow":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M1.292 5.856L11.54 0v24l-4.095-2.38V14.18l-3.07 1.78v-4.73l3.07-1.78V7.64l-6.153 3.57V5.856zm21.416 0L12.46 0v24l4.095-2.38V14.18l3.07 1.78v-4.73l-3.07-1.78V7.64l6.153 3.57V5.856z"/></svg>;
    case "keras":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M24 0H0v24h24V0zM12.92 18.59l-4.14-5.26v5.26H6.11V5.41h2.67v5.82l4.01-5.82h3.19l-4.52 6.16 4.71 7.02h-3.25z"/></svg>;
    case "scikitlearn":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 4a8 8 0 0 1 7.45 5.09A7.95 7.95 0 0 0 12 7a7.95 7.95 0 0 0-7.45 2.09A8 8 0 0 1 12 4zm0 16a8 8 0 0 1-7.45-5.09A7.95 7.95 0 0 0 12 17a7.95 7.95 0 0 0 7.45-2.09A8 8 0 0 1 12 20z"/></svg>;
    case "opencv":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 0a6 6 0 0 0-6 6 6 6 0 0 0 1.258 3.659L3.5 16.5A6 6 0 0 0 0 21a6 6 0 0 0 6 6 6 6 0 0 0 4.341-1.859l1.659-3.75a6 6 0 0 0 3.659 1.258 6 6 0 0 0 6-6 6 6 0 0 0-1.859-4.341l-3.75-1.659A6 6 0 0 0 18 6a6 6 0 0 0-6-6zm0 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM6 18a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm12 0a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/></svg>;
    case "yolo":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="12" r="4"/><path d="M12 3v3m0 12v3M3 12h3m12 0h3"/></svg>;
    case "cnn":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="8" height="8" rx="1"/><rect x="14" y="2" width="8" height="8" rx="1"/><rect x="8" y="14" width="8" height="8" rx="1"/><path d="M6 10v2a2 2 0 0 0 2 2h4m6-4v2a2 2 0 0 1-2 2h-4"/></svg>;
    case "lstm":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="12" r="3"/><path d="M9 12h6m-3-3l3 3-3 3"/><path d="M18 9a6 6 0 0 0-12 0"/></svg>;
    case "vit":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>;
    case "gnn":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="12" cy="18" r="3"/><line x1="8.5" y1="7.5" x2="10" y2="15.5"/><line x1="15.5" y1="7.5" x2="14" y2="15.5"/><line x1="9" y1="6" x2="15" y2="6"/></svg>;
    case "cpp":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M22.38 5.75L12.5.04a1 1 0 0 0-1 0L1.62 5.75A1 1 0 0 0 1 6.62v10.76a1 1 0 0 0 .62.87l9.88 5.71a1 1 0 0 0 1 0l9.88-5.71a1 1 0 0 0 .62-.87V6.62a1 1 0 0 0-.62-.87zM9.25 14.5a3.25 3.25 0 1 1 0-6.5c1.2 0 2.15.6 2.7 1.5l-1.35.8c-.3-.5-.7-.8-1.35-.8a1.75 1.75 0 1 0 0 3.5c.65 0 1.05-.3 1.35-.8l1.35.8c-.55.9-1.5 1.5-2.7 1.5zm6.75-2h-1v1h-1v-1h-1v-1h1v-1h1v1h1v1zm4 0h-1v1h-1v-1h-1v-1h1v-1h1v1h1v1z"/></svg>;
    case "c":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M22.38 5.75L12.5.04a1 1 0 0 0-1 0L1.62 5.75A1 1 0 0 0 1 6.62v10.76a1 1 0 0 0 .62.87l9.88 5.71a1 1 0 0 0 1 0l9.88-5.71a1 1 0 0 0 .62-.87V6.62a1 1 0 0 0-.62-.87zM12 16a4 4 0 1 1 0-8c1.6 0 2.8.8 3.5 2l-1.8 1c-.4-.7-1-.1-1.7-.1a2 2 0 1 0 0 4c.7 0 1.3-.3 1.7-1l1.8 1c-.7 1.2-1.9 2.1-3.5 2.1z"/></svg>;
    case "go":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M1.81 10.07h4.88c-.1.52-.22 1.07-.36 1.62H1.81c.15-.55.26-1.1.36-1.62zm-.83 3.32h5.12c-.22.68-.48 1.35-.78 1.99H1.42a17.6 17.6 0 0 1-.44-1.99zm14.3-3.32c1.78 0 3.01.76 3.65 2.17h-2.18c-.37-.53-.94-.85-1.57-.85-1.12 0-1.89.89-1.89 2.15 0 1.25.75 2.13 1.87 2.13.82 0 1.45-.48 1.67-1.2h-1.85v-1.62h4.08v3.94h-1.68v-.79c-.58.62-1.4 1.01-2.39 1.01-2.22 0-3.88-1.55-3.88-3.62 0-2.07 1.68-3.32 4.17-3.32zm8.72 3.32c0 2.06-1.6 3.32-3.8 3.32-2.2 0-3.8-1.26-3.8-3.32 0-2.06 1.6-3.32 3.8-3.32 2.2 0 3.8 1.26 3.8 3.32zm-2.05 0c0-1.25-.74-2.13-1.75-2.13-1.01 0-1.75.88-1.75 2.13 0 1.25.74 2.13 1.75 2.13 1.01 0 1.75-.88 1.75-2.13z"/></svg>;
    case "matlab":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 18s4-12 7-12 4 14 7 14 6-8 6-8"/><path d="M2 18h20"/></svg>;
    case "sql":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2C6.48 2 2 3.79 2 6v12c0 2.21 4.48 4 10 4s10-1.79 10-4V6c0-2.21-4.48-4-10-4zm0 2c4.42 0 8 1.34 8 2s-3.58 2-8 2-8-1.34-8-2 3.58-2 8-2zm0 6c4.42 0 8-1.34 8-2v3c0 .66-3.58 2-8 2s-8-1.34-8-2V8c0 .66 3.58 2 8 2zm0 6c4.42 0 8-1.34 8-2v3c0 .66-3.58 2-8 2s-8-1.34-8-2v-3c0 .66 3.58 2 8 2z"/></svg>;
    case "javascript":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.465.735-.63 1.29-.495.315.075.69.3.885.63.795-.54.795-.54 1.335-.9-.33-.525-.66-.84-1.05-1.05-.72-.39-1.74-.48-2.505-.21-1.05.345-1.74 1.23-1.635 2.37.12 1.35 1.2 1.95 2.505 2.475.99.39 1.485.645 1.62 1.155.255.84-.33 1.41-1.47 1.41-.855 0-1.425-.375-1.875-1.08-.6.39-.6.39-1.35.87.27.465.615.84 1.05 1.14 1.02.72 2.52.84 3.66.39 1.455-.57 2.145-1.77 1.965-3.345z"/></svg>;
    case "fastapi":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm.853 4.5l-1.037 6.223h3.582L10.293 19.5l1.037-6.223H7.748L12.853 4.5z"/></svg>;
    case "flask":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 3h6m-3 0v6.5L19 20A1 1 0 0 1 18.15 21H5.85A1 1 0 0 1 5 20l7-10.5V3z"/><circle cx="10" cy="16" r="1" fill="currentColor"/><circle cx="14" cy="18" r="1" fill="currentColor"/></svg>;
    case "django":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M11.146 0h3.125v16.71c-1.385.297-2.61.41-3.754.41-3.415 0-4.994-1.56-4.994-4.502 0-3.05 1.83-4.662 4.708-4.662.338 0 .614.02.915.082V0zm0 10.457a2.53 2.53 0 0 0-.675-.082c-1.42 0-2.228.777-2.228 2.27 0 1.41.777 2.128 2.188 2.128.246 0 .47-.02.715-.062v-4.254zM16.142 5.035h3.124v11.838h-3.124V5.035zM16.142 0h3.124v3.15h-3.124V0z"/></svg>;
    case "odoo":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11z"/></svg>;
    case "rest":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M8 12h8m-4-4v8"/><circle cx="8" cy="12" r="1.5" fill="currentColor"/><circle cx="16" cy="12" r="1.5" fill="currentColor"/></svg>;
    case "postgresql":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M11.968 0C5.782 0 .762 4.674.762 10.988c0 3.738 1.95 7.027 4.945 8.995l-.66 3.09 3.518-1.78c1.077.34 2.226.53 3.403.53 6.186 0 11.206-4.674 11.206-10.988S18.154 0 11.968 0zm-2.43 14.51a2.15 2.15 0 1 1 0-4.3 2.15 2.15 0 0 1 0 4.3zm5.86 0a2.15 2.15 0 1 1 0-4.3 2.15 2.15 0 0 1 0 4.3z"/></svg>;
    case "react":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="12" rx="10" ry="4.5"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>;
    case "html":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718h10.059l.236-2.656H5.414l.691 8.031h8.809l-.363 3.938-2.551.688-2.547-.688-.164-1.875H6.609l.328 4.078 5.035 1.391 5.039-1.391.688-7.797H8.531z"/></svg>;
    case "css":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718h10.059l.236-2.656H5.414l.691 8.031h8.809l-.363 3.938-2.551.688-2.547-.688-.164-1.875H6.609l.328 4.078 5.035 1.391 5.039-1.391.688-7.797H8.531z"/></svg>;
    case "plotly":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M3 3h3v18H3V3zm6 6h3v12H9V9zm6-4h3v16h-3V5zm6 8h3v8h-3v-8z"/></svg>;
    case "folium":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>;
    case "leaflet":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12c0 5.52 4.48 10 10 10s10-4.48 10-10C22 6.48 17.52 2 12 2zm-1 14.5l-3.5-3.5 1.41-1.41L11 13.67l5.09-5.09L17.5 10 11 16.5z"/></svg>;
    case "git":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187"/></svg>;
    case "threejs":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M3.17 2L2 21.83 12 24l10-2.17L20.83 2H3.17zM17.5 19.5l-5.5 1.2-5.5-1.2-.91-10.67h12.82L17.5 19.5zM7.66 13l.25 3.03L12 17.1l4.09-.9.41-4.85H7.25L7.02 9.7h9.96l.25-2.34H6.77L6.5 4.5h11l.25 2.5H6.75L7 9.7h9.95l-.5 5.52L12 16.4l-4.45-.97L7.3 13h.36z"/></svg>;
    case "nextjs":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 0 1-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 0 0-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.25 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 0 0-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 0 1-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 0 1-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 0 1 .174-.143c.096-.047.134-.051.54-.051.478 0 .558.018.682.154.035.038 1.337 1.999 2.895 4.361a10760.433 10760.433 0 0 0 4.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 0 0 2.466-2.163 11.944 11.944 0 0 0 2.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747-.652-4.506-3.859-8.292-8.208-9.695a12.597 12.597 0 0 0-2.499-.523A33.119 33.119 0 0 0 11.573 0zm4.069 7.217c.347 0 .408.005.486.047a.473.473 0 0 1 .237.277c.018.06.023 1.365.018 4.304l-.006 4.218-.744-1.14-.746-1.14v-3.066c0-1.982.01-3.097.023-3.15a.478.478 0 0 1 .233-.296c.096-.05.13-.054.5-.054z"/></svg>;
    case "github":
      return <Github size={20} color={color}/>;
    case "linux":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.186 2.002c-2.482 0-4.004 1.69-4.004 4.027 0 1.258.468 2.47 1.053 3.328-.585 1.547-2.316 2.508-3.978 2.508-1.52 0-2.808-.877-2.808-2.34 0-1.848 1.989-2.574 3.744-2.574.678 0 1.345.117 1.93.351.293-.76.41-1.579.41-2.4 0-3.626-2.748-6.198-6.257-6.198C.877-1.294-1.286 1.923-1.286 5.84c0 4.797 3.451 8.892 8.307 8.892 2.632 0 4.797-1.229 6.023-3.158 1.111 1.93 3.333 3.158 5.965 3.158 4.856 0 8.307-4.095 8.307-8.892 0-3.917-2.163-7.134-3.567-7.134-3.509 0-6.257 2.572-6.257 6.198 0 .82.117 1.64.41 2.4.585-.234 1.252-.351 1.93-.351 1.755 0 3.744.726 3.744 2.574 0 1.463-1.288 2.34-2.808 2.34-1.662 0-3.393-.961-3.978-2.508.585-.858 1.053-2.07 1.053-3.328 0-2.337-1.522-4.027-4.004-4.027z"/></svg>;
    case "postman":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13.545 0C6.674 0 0 5.487 0 12.358c0 4.605 2.656 8.59 6.55 10.518l3.18-5.507a6.233 6.233 0 0 1-.84-3.111c0-3.447 2.795-6.242 6.242-6.242 1.341 0 2.578.423 3.59 1.144L21.84 3.74A13.432 13.432 0 0 0 13.545 0z"/></svg>;
    case "jupyter":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M7.18 3.42a8.55 8.55 0 0 0-4.9 7.62c0 4.3 3.19 7.9 7.42 8.48.5-.7 1.03-1.42 1.58-2.15-3.08-.4-5.46-3.04-5.46-6.33 0-2.45 1.32-4.57 3.28-5.69l-1.92-1.93zm9.64 0l-1.92 1.93c1.96 1.12 3.28 3.24 3.28 5.69 0 3.29-2.38 5.93-5.46 6.33.55.73 1.08 1.45 1.58 2.15 4.23-.58 7.42-4.18 7.42-8.48 0-3.16-1.84-5.91-4.9-7.62z"/></svg>;
    case "numpy":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M2.25 4.5v15h4.5v-7.5l6 7.5h4.5v-15h-4.5v7.5l-6-7.5h-4.5z"/></svg>;
    case "pandas":
      return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M3 3h4v18H3V3zm7 0h4v18h-4V3zm7 0h4v18h-4V3z"/></svg>;
    default:
      return <Code2 size={20} color={color}/>;
  }
}

function ZebraWord({ text, className = "", style = {}, isYellow = false, stripeColor = null }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  // animState = null | { targets: { [charIdx]: { inDir, outDir } }, phase: 'in'|'hold'|'out', active: boolean }
  const [animState, setAnimState] = useState(null);

  const validIndices = useMemo(() => {
    const indices = [];
    for (let i = 0; i < text.length; i++) {
      if (/[a-zA-Z0-9]/.test(text[i])) indices.push(i);
    }
    return indices;
  }, [text]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); observer.unobserve(el); }
    }, { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const DIRS = useMemo(() => ["Up", "Down", "Left", "Right"], []);

  useEffect(() => {
    if (!inView || validIndices.length === 0) return;
    let t1, t2, t3, t4, frameId;

    const runCycle = () => {
      // Pick 2 to 4 TRULY RANDOM non-contiguous letter indices across the text
      const maxPick = Math.min(validIndices.length, 4);
      const minPick = Math.min(validIndices.length, 2);
      const countToPick = Math.floor(Math.random() * (maxPick - minPick + 1)) + minPick;

      // Random non-sequential index sampler
      const copy = [...validIndices];
      const pickedIndices = [];
      for (let i = 0; i < countToPick; i++) {
        const randPos = Math.floor(Math.random() * copy.length);
        pickedIndices.push(copy[randPos]);
        copy.splice(randPos, 1);
      }

      const targets = {};
      pickedIndices.forEach(idx => {
        targets[idx] = {
          inDir: DIRS[Math.floor(Math.random() * DIRS.length)],
          outDir: DIRS[Math.floor(Math.random() * DIRS.length)],
        };
      });

      // Step 1: Initialize 'in' phase at offscreen starting position
      setAnimState({ targets, phase: "in", active: false });

      // Step 2: Activate slide IN in next tick
      frameId = requestAnimationFrame(() => {
        setAnimState(prev => prev ? { ...prev, active: true } : null);
      });

      // Step 3: Hold phase after slide IN finishes (420ms)
      t1 = setTimeout(() => {
        setAnimState(prev => prev ? { ...prev, phase: "hold" } : null);
      }, 420);

      // Step 4: Prepare slide OUT (1620ms total hold)
      t2 = setTimeout(() => {
        setAnimState(prev => prev ? { ...prev, phase: "out", active: false } : null);
        frameId = requestAnimationFrame(() => {
          setAnimState(prev => prev ? { ...prev, active: true } : null);
        });
      }, 1620);

      // Step 5: Complete cycle and reset to idle (2050ms)
      t3 = setTimeout(() => {
        setAnimState(null);
        t4 = setTimeout(runCycle, Math.random() * 900 + 1300);
      }, 2050);
    };

    t4 = setTimeout(runCycle, 600);
    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [inView, validIndices, DIRS]);

  const triggerNow = () => {
    if (validIndices.length === 0 || animState !== null) return;
    const copy = [...validIndices];
    const pickedIndices = [];
    const countToPick = Math.min(validIndices.length, 4);
    for (let i = 0; i < countToPick; i++) {
      const randPos = Math.floor(Math.random() * copy.length);
      pickedIndices.push(copy[randPos]);
      copy.splice(randPos, 1);
    }

    const targets = {};
    pickedIndices.forEach(idx => {
      targets[idx] = {
        inDir: DIRS[Math.floor(Math.random() * DIRS.length)],
        outDir: DIRS[Math.floor(Math.random() * DIRS.length)],
      };
    });

    setAnimState({ targets, phase: "in", active: false });
    requestAnimationFrame(() => {
      setAnimState(prev => prev ? { ...prev, active: true } : null);
    });
    setTimeout(() => setAnimState(prev => prev ? { ...prev, phase: "hold" } : null), 420);
    setTimeout(() => {
      setAnimState(prev => prev ? { ...prev, phase: "out", active: false } : null);
      requestAnimationFrame(() => setAnimState(prev => prev ? { ...prev, active: true } : null));
    }, 1400);
    setTimeout(() => setAnimState(null), 1820);
  };

  // Direction transform helpers
  const getOffscreenTransform = (dir) => {
    switch (dir) {
      case "Up": return "translate3d(0, -108%, 0)";
      case "Down": return "translate3d(0, 108%, 0)";
      case "Left": return "translate3d(-108%, 0, 0)";
      case "Right": return "translate3d(108%, 0, 0)";
      default: return "translate3d(0, -108%, 0)";
    }
  };

  const getOppositeOffscreenTransform = (dir) => {
    switch (dir) {
      case "Up": return "translate3d(0, 108%, 0)";
      case "Down": return "translate3d(0, -108%, 0)";
      case "Left": return "translate3d(108%, 0, 0)";
      case "Right": return "translate3d(-108%, 0, 0)";
      default: return "translate3d(0, 108%, 0)";
    }
  };

  // Tokenize text into words and spaces
  const tokens = useMemo(() => text.split(/(\s+)/), [text]);

  let globalCharCounter = 0;

  return (
    <span
      ref={ref}
      className={`zebra-word-container ${className}`}
      style={{ display: "inline", whiteSpace: "normal", ...style }}
      onMouseEnter={triggerNow}
    >
      {tokens.map((token, tokenIdx) => {
        // Natural whitespace for space runs to ensure responsive word-wrapping across all viewports
        if (/\s+/.test(token)) {
          globalCharCounter += token.length;
          return <React.Fragment key={tokenIdx}>{token}</React.Fragment>;
        }

        const wordCharStartIndex = globalCharCounter;
        globalCharCounter += token.length;

        return (
          <span
            key={tokenIdx}
            className="zebra-word-unit"
            style={{ display: "inline", whiteSpace: "nowrap" }}
          >
            {token.split("").map((char, charInWordIdx) => {
              const charIdx = wordCharStartIndex + charInWordIdx;
              const targetInfo = animState?.targets?.[charIdx];
              const isTarget = !!targetInfo;
              const phase = isTarget ? animState.phase : "idle";
              const inDir = isTarget ? targetInfo.inDir : "Up";
              const outDir = isTarget ? targetInfo.outDir : "Up";
              const isActive = isTarget ? animState.active : false;

              let solidTransform = "translate3d(0, 0, 0)";
              let solidOpacity = 1;
              let stripedTransform = getOppositeOffscreenTransform(inDir);
              let stripedOpacity = 0;
              let transition = "none";

              const smoothTransition = "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease";

              if (isTarget) {
                if (phase === "in") {
                  if (!isActive) {
                    solidTransform = "translate3d(0, 0, 0)";
                    solidOpacity = 1;
                    stripedTransform = getOppositeOffscreenTransform(inDir);
                    stripedOpacity = 0;
                    transition = "none";
                  } else {
                    solidTransform = getOffscreenTransform(inDir);
                    solidOpacity = 0;
                    stripedTransform = "translate3d(0, 0, 0)";
                    stripedOpacity = 1;
                    transition = smoothTransition;
                  }
                } else if (phase === "hold") {
                  solidTransform = getOffscreenTransform(inDir);
                  solidOpacity = 0;
                  stripedTransform = "translate3d(0, 0, 0)";
                  stripedOpacity = 1;
                  transition = "none";
                } else if (phase === "out") {
                  if (!isActive) {
                    stripedTransform = "translate3d(0, 0, 0)";
                    stripedOpacity = 1;
                    solidTransform = getOppositeOffscreenTransform(outDir);
                    solidOpacity = 0;
                    transition = "none";
                  } else {
                    stripedTransform = getOffscreenTransform(outDir);
                    stripedOpacity = 0;
                    solidTransform = "translate3d(0, 0, 0)";
                    solidOpacity = 1;
                    transition = smoothTransition;
                  }
                }
              }

              const customStripeStyle = stripeColor
                ? {
                    backgroundImage: `repeating-linear-gradient(${
                      inDir === "Left" || inDir === "Right" ? "-55deg" : "35deg"
                    }, ${stripeColor} 0px, ${stripeColor} 3px, transparent 3px, transparent 7px)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }
                : {};

              return (
                <span key={charIdx} className="zebra-char-box">
                  {/* Layer 1: Solid base letter */}
                  <span
                    className="zebra-layer"
                    style={{
                      transform: solidTransform,
                      opacity: solidOpacity,
                      transition,
                    }}
                  >
                    {char}
                  </span>

                  {/* Layer 2: Striped letter overlay with solid edge contours */}
                  <span
                    className={`zebra-layer zebra-striped-layer ${
                      !stripeColor ? (isYellow ? "zebra-striped-bold-yellow" : "zebra-striped-bold-white") : ""
                    }`}
                    aria-hidden="true"
                    style={{
                      transform: stripedTransform,
                      opacity: stripedOpacity,
                      transition,
                      ...customStripeStyle,
                    }}
                  >
                    {char}
                  </span>
                </span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}

function HeroHeading() {
  // line 1: "Building software\n" — typed first
  // line 2: "that " (plain) + "thinks." (em)
  const SEGMENTS = [
    { text: "Building software\nthat ", em: false },
    { text: "thinks.",               em: true  },
  ];
  const { nodes, done } = useTypewriter(SEGMENTS, { speed: 42, startDelay: 400 });

  // Split first segment at the newline for the <br/> to work
  const line1End = nodes[0]?.props?.children?.indexOf("\n") ?? -1;
  const rawLine1 = nodes[0]?.props?.children ?? "";
  const beforeBreak = line1End >= 0 ? rawLine1.slice(0, line1End) : rawLine1;
  const afterBreak  = line1End >= 0 ? rawLine1.slice(line1End + 1) : "";

  return (
    <h1 className="hero-title" aria-label="Building software that thinks.">
      {beforeBreak}
      {line1End >= 0 && <br/>}
      {afterBreak}
      {done ? <em><ZebraWord text="thinks." isYellow={true} /></em> : nodes[1]}
      <span className={`tw-cursor${done ? " tw-cursor--done" : ""}`}>|</span>
    </h1>
  );
}

function SkillGlobe() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [rotation, setRotation] = useState({ rx: 0.2, ry: 0 });
  const [stageSize, setStageSize] = useState(520);
  const isHoveredRef = useRef(false);
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });

  const categories = ["All", "AI / ML", "Programming", "Backend", "Frontend / Data", "Engineering"];
  const numItems = SKILL_ITEMS.length;

  // Responsive radius: scales with the container size
  const radius = Math.min(stageSize * 0.37, 190);

  const points = useMemo(() => {
    return SKILL_ITEMS.map((skill, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / numItems);
      const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);
      return {
        ...skill,
        x0: radius * Math.sin(phi) * Math.cos(theta),
        y0: radius * Math.sin(phi) * Math.sin(theta),
        z0: radius * Math.cos(phi),
      };
    });
  }, [numItems, radius]);

  // Watch container size
  useEffect(() => {
    if (!stageRef.current) return;
    const ro = new ResizeObserver(entries => {
      const { width } = entries[0].contentRect;
      setStageSize(width);
      if (canvasRef.current) {
        canvasRef.current.width = width;
        canvasRef.current.height = width;
      }
    });
    ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let animId;
    let lastTime = performance.now();

    const renderLoop = (now) => {
      const delta = (now - lastTime) / 1000;
      lastTime = now;

      if (!isHoveredRef.current && !isDraggingRef.current) {
        setRotation((prev) => ({
          rx: prev.rx + 0.04 * delta,
          ry: prev.ry + 0.32 * delta,
        }));
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        const cx = w / 2;
        const cy = h / 2;

        ctx.strokeStyle = "rgba(168, 85, 247, 0.15)";
        ctx.lineWidth = 1;

        const numRings = 7;
        for (let i = 1; i < numRings; i++) {
          const latPhi = (Math.PI * i) / numRings;
          const ringR = radius * Math.sin(latPhi);
          const ringY0 = radius * Math.cos(latPhi);

          ctx.beginPath();
          for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.2) {
            const rx0 = ringR * Math.cos(a);
            const ry0 = ringY0;
            const rz0 = ringR * Math.sin(a);

            const cosY = Math.cos(rotation.ry);
            const sinY = Math.sin(rotation.ry);
            const cosX = Math.cos(rotation.rx);
            const sinX = Math.sin(rotation.rx);

            const x1 = rx0 * cosY + rz0 * sinY;
            const z1 = -rx0 * sinY + rz0 * cosY;
            const y2 = ry0 * cosX - z1 * sinX;
            const z2 = ry0 * sinX + z1 * cosX;

            const scale = 500 / (500 - z2);
            const px = cx + x1 * scale;
            const py = cy + y2 * scale;

            if (a === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(renderLoop);
    };

    animId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(animId);
  }, [rotation, radius]);

  const handleMouseDown = (e) => {
    isDraggingRef.current = true;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };
  const handleMouseMove = (e) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    setRotation((prev) => ({ rx: prev.rx - dy * 0.005, ry: prev.ry + dx * 0.005 }));
  };
  const handleMouseUp = () => { isDraggingRef.current = false; };

  // Touch drag support
  const handleTouchStart = (e) => {
    const t = e.touches[0];
    isDraggingRef.current = true;
    isHoveredRef.current = true;
    dragStartRef.current = { x: t.clientX, y: t.clientY };
  };
  const handleTouchMove = (e) => {
    if (!isDraggingRef.current) return;
    e.preventDefault();
    const t = e.touches[0];
    const dx = t.clientX - dragStartRef.current.x;
    const dy = t.clientY - dragStartRef.current.y;
    dragStartRef.current = { x: t.clientX, y: t.clientY };
    setRotation((prev) => ({ rx: prev.rx - dy * 0.005, ry: prev.ry + dx * 0.005 }));
  };
  const handleTouchEnd = () => { isDraggingRef.current = false; isHoveredRef.current = false; };

  const cosY = Math.cos(rotation.ry);
  const sinY = Math.sin(rotation.ry);
  const cosX = Math.cos(rotation.rx);
  const sinX = Math.sin(rotation.rx);

  const projectedNodes = points.map((pt) => {
    const x1 = pt.x0 * cosY + pt.z0 * sinY;
    const z1 = -pt.x0 * sinY + pt.z0 * cosY;
    const y2 = pt.y0 * cosX - z1 * sinX;
    const z2 = pt.y0 * sinX + z1 * cosX;

    const perspective = 500;
    const scale = perspective / (perspective - z2);
    const alpha = Math.max(0.2, Math.min(1, (z2 + radius) / (2 * radius)));
    const isMatch = activeCategory === "All" || pt.category === activeCategory;

    return {
      ...pt,
      px: x1 * scale,
      py: y2 * scale,
      z2,
      scale,
      alpha: isMatch ? alpha : alpha * 0.22,
      zIndex: Math.round(z2 + radius),
      isMatch,
    };
  });

  // Scale icon size with globe
  const iconScale = Math.min(1, stageSize / 520);
  const nodeSize = Math.round(44 * iconScale);

  return (
    <div className="skills-globe-wrapper">
      <div className="skills-category-filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`cat-pill ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div
        ref={stageRef}
        className="globe-stage"
        onMouseEnter={() => { isHoveredRef.current = true; }}
        onMouseLeave={() => { isHoveredRef.current = false; setHoveredSkill(null); isDraggingRef.current = false; }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <canvas ref={canvasRef} width={stageSize} height={stageSize} className="globe-canvas" />

        <div className="nodes-container">
          {projectedNodes.map((node) => {
            const isHovered = hoveredSkill?.name === node.name;
            return (
              <div
                key={node.name}
                className={`globe-node ${isHovered ? "hovered" : ""} ${!node.isMatch ? "dimmed" : ""}`}
                style={{
                  transform: `translate3d(${node.px}px, ${node.py}px, 0px) scale(${isHovered ? 1.35 : node.scale * 0.9})`,
                  opacity: isHovered ? 1 : node.alpha,
                  zIndex: isHovered ? 9999 : node.zIndex,
                }}
                onMouseEnter={(e) => {
                  e.stopPropagation();
                  isHoveredRef.current = true;
                  setHoveredSkill(node);
                }}
                onTouchStart={(e) => {
                  e.stopPropagation();
                  setHoveredSkill(node);
                }}
              >
                <div
                  className="node-icon-wrapper"
                  style={{
                    width: nodeSize, height: nodeSize,
                    color: node.color,
                    borderColor: isHovered ? node.color : "rgba(255,255,255,0.14)",
                    boxShadow: isHovered ? `0 0 24px ${node.color}aa, inset 0 0 12px ${node.color}55` : "0 4px 12px rgba(0,0,0,0.4)"
                  }}
                >
                  <SkillIcon type={node.icon} color={node.color} />
                </div>

                {isHovered && (
                  <div className="node-tooltip">
                    <span className="tooltip-name">{node.name.toUpperCase()}</span>
                    <span className="tooltip-cat">{node.category}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────── Icon Rain ───────────────────────────── */
const RAIN_ICONS = [
  // python
  "M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05",
  // react (use a circle + lines approximation drawn separately)
  null, // placeholder — we'll draw react differently
  // git
  "M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187",
  // html5
  "M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718h10.059l.236-2.656H5.414l.691 8.031h8.809l-.363 3.938-2.551.688-2.547-.688-.164-1.875H6.609l.328 4.078 5.035 1.391 5.039-1.391.688-7.797H8.531",
  // fastapi lightning
  "M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm.853 4.5l-1.037 6.223h3.582L10.293 19.5l1.037-6.223H7.748L12.853 4.5z",
];

const RAIN_COLORS = [
  "#EE4C2C", "#61DAFB", "#F05032", "#3776AB", "#F7DF1E",
  "#059669", "#00ADD8", "#A855F7", "#FF6C37", "#FCC624",
  "#4DABCF", "#10B981", "#d9ff62", "#818CF8", "#00F0FF",
];

function drawRainIcon(ctx, iconIndex, x, y, size, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.translate(x - size / 2, y - size / 2);
  ctx.scale(size / 24, size / 24);

  if (iconIndex === 1) {
    // React: ellipses + center dot
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(12, 12, 10, 4.5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(12, 12, 10, 4.5, Math.PI / 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(12, 12, 10, 4.5, -Math.PI / 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(12, 12, 2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const p = new Path2D(RAIN_ICONS[iconIndex]);
    ctx.fill(p);
  }
  ctx.restore();
}

function IconRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let started = Date.now();
    const DURATION = 4200; // ms total
    const FADE_START = 3200;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    // Generate drops
    const drops = Array.from({ length: 38 }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: -Math.random() * window.innerHeight * 0.9 - 30,
      vy: 1.8 + Math.random() * 3.2,
      size: 18 + Math.random() * 22,
      icon: Math.floor(Math.random() * RAIN_ICONS.length),
      color: RAIN_COLORS[Math.floor(Math.random() * RAIN_COLORS.length)],
      rotation: (Math.random() - 0.5) * 0.6,
      spin: (Math.random() - 0.5) * 0.025,
      landed: false,
      landY: window.innerHeight * (0.55 + Math.random() * 0.35),
      alpha: 0.7 + Math.random() * 0.3,
      delay: Math.random() * 1200,
    }));

    function animate() {
      const now = Date.now();
      const elapsed = now - started;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const globalFade = elapsed > FADE_START
        ? 1 - Math.min(1, (elapsed - FADE_START) / (DURATION - FADE_START))
        : 1;

      if (globalFade <= 0) {
        canvas.style.display = "none";
        return;
      }

      drops.forEach(drop => {
        if (elapsed < drop.delay) return;
        if (!drop.landed) {
          drop.y += drop.vy;
          drop.rotation += drop.spin;
          if (drop.y >= drop.landY) {
            drop.landed = true;
            drop.y = drop.landY;
          }
        }
        const a = drop.landed
          ? drop.alpha * globalFade * 0.55
          : drop.alpha * globalFade;

        ctx.save();
        ctx.translate(drop.x, drop.y);
        ctx.rotate(drop.rotation);
        ctx.translate(-drop.x, -drop.y);
        drawRainIcon(ctx, drop.icon, drop.x, drop.y, drop.size, drop.color, a);
        ctx.restore();
      });

      raf = requestAnimationFrame(animate);
    }
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0, left: 0,
        width: "100%", height: "100%",
        pointerEvents: "none",
        zIndex: 9999,
      }}
    />
  );
}

/* ─────────────────────── Cursor Glitch Follower ──────────────────────── */
const CURSOR_COLORS = [
  "#d9ff62",  // site accent green
  "#00F0FF",  // cyan
  "#A855F7",  // purple
  "#FF6C37",  // orange
  "#61DAFB",  // react blue
  "#EC4899",  // pink
  "#FCC624",  // yellow
];

const CURSOR_SYMBOLS = [
  // neuron node — filled center with glowing spikes
  ({ style, color }) => (
    <svg viewBox="0 0 32 32" style={style} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
      <circle cx="16" cy="16" r="4.5" fill={color} fillOpacity="0.25"/>
      <line x1="16" y1="1" x2="16" y2="9"/>
      <line x1="16" y1="23" x2="16" y2="31"/>
      <line x1="1" y1="16" x2="9" y2="16"/>
      <line x1="23" y1="16" x2="31" y2="16"/>
      <line x1="5" y1="5" x2="10.5" y2="10.5"/>
      <line x1="21.5" y1="21.5" x2="27" y2="27"/>
      <line x1="27" y1="5" x2="21.5" y2="10.5"/>
      <line x1="5" y1="27" x2="10.5" y2="21.5"/>
    </svg>
  ),
  // brain — bold filled-stroke with folds
  ({ style, color }) => (
    <svg viewBox="0 0 32 32" style={style} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 22c-2.5-1.2-4-3.5-4-6.5a6.5 6.5 0 0 1 4-6A5.5 5.5 0 0 1 17.5 7a5.5 5.5 0 0 1 5.5 3.5 5.5 5.5 0 0 1 4 5c0 3.2-2 5.5-4.5 6.5v2.5H7V22z" fill={color} fillOpacity="0.12"/>
      <path d="M13 14c0-1.5 1.5-2.5 3-2m5.5 6.5c0 1-1 2-2.5 2m-3.5-7v5m4.5-5v5"/>
    </svg>
  ),
  // robot head — bolder, filled eyes
  ({ style, color }) => (
    <svg viewBox="0 0 32 32" style={style} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="9" width="20" height="15" rx="3.5" fill={color} fillOpacity="0.12"/>
      <rect x="10" y="13" width="5" height="4" rx="1.5" fill={color} fillOpacity="0.5"/>
      <rect x="17" y="13" width="5" height="4" rx="1.5" fill={color} fillOpacity="0.5"/>
      <line x1="13" y1="21" x2="19" y2="21"/>
      <line x1="16" y1="6" x2="16" y2="9"/>
      <circle cx="16" cy="5" r="2" fill={color}/>
      <line x1="6" y1="17" x2="3" y2="17"/>
      <line x1="26" y1="17" x2="29" y2="17"/>
    </svg>
  ),
  // circuit crosshair — corner pads + center
  ({ style, color }) => (
    <svg viewBox="0 0 32 32" style={style} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
      <circle cx="16" cy="16" r="3.5" fill={color} fillOpacity="0.3"/>
      <path d="M16 3v9M16 20v9M3 16h9M20 16h9"/>
      <rect x="4" y="4" width="5" height="5" rx="1" fill={color} fillOpacity="0.4"/>
      <rect x="23" y="4" width="5" height="5" rx="1" fill={color} fillOpacity="0.4"/>
      <rect x="4" y="23" width="5" height="5" rx="1" fill={color} fillOpacity="0.4"/>
      <rect x="23" y="23" width="5" height="5" rx="1" fill={color} fillOpacity="0.4"/>
    </svg>
  ),
  // DNA / double helix node
  ({ style, color }) => (
    <svg viewBox="0 0 32 32" style={style} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
      <path d="M10 4c0 6 12 6 12 12S10 22 10 28"/>
      <path d="M22 4c0 6-12 6-12 12s12 6 12 12"/>
      <line x1="10" y1="10" x2="22" y2="10"/>
      <line x1="10" y1="16" x2="22" y2="16"/>
      <line x1="10" y1="22" x2="22" y2="22"/>
    </svg>
  ),
];

function CursorGlitch() {
  const trailRef = useRef([]);
  const posRef = useRef({ x: -999, y: -999 });
  const frameRef = useRef(null);
  const containerRef = useRef(null);
  const [particles, setParticles] = useState([]);
  const tickRef = useRef(0);

  useEffect(() => {
    const handleMove = (e) => {
      const cx = e.clientX ?? e.touches?.[0]?.clientX;
      const cy = e.clientY ?? e.touches?.[0]?.clientY;
      if (cx === undefined) return;
      posRef.current = { x: cx, y: cy };
      tickRef.current += 1;

      // Spawn a new particle every ~3 ticks
      if (tickRef.current % 3 === 0) {
        const id = Date.now() + Math.random();
        const iconIdx = Math.floor(Math.random() * CURSOR_SYMBOLS.length);
        const color = CURSOR_COLORS[Math.floor(Math.random() * CURSOR_COLORS.length)];
        const offset = {
          x: (Math.random() - 0.5) * 36,
          y: (Math.random() - 0.5) * 36,
        };
        const size = 20 + Math.random() * 16;
        const rotation = (Math.random() - 0.5) * 50;
        setParticles(prev => [
          ...prev.slice(-10),
          { id, x: cx + offset.x, y: cy + offset.y, iconIdx, color, size, rotation, born: Date.now() },
        ]);
      }
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("touchmove", handleMove, { passive: true });

    // GC old particles
    const gc = setInterval(() => {
      const now = Date.now();
      setParticles(prev => prev.filter(p => now - p.born < 950));
    }, 200);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("touchmove", handleMove);
      clearInterval(gc);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 9998,
        overflow: "hidden",
      }}
    >
      {particles.map(p => {
        const Symbol = CURSOR_SYMBOLS[p.iconIdx];
        const age = Date.now() - p.born;
        const lifeRatio = Math.min(1, age / 950);
        // fresh: 0.75 opacity, fades to 0
        const alpha = Math.pow(1 - lifeRatio, 1.4) * 0.75;
        const scale = 0.55 + lifeRatio * 0.6;
        // glitch drift: subtle horizontal jitter in last 40% of life
        const glitchX = lifeRatio > 0.6 ? (Math.random() - 0.5) * 6 : 0;
        const glitchY = lifeRatio > 0.75 ? (Math.random() - 0.5) * 3 : 0;
        const color = p.color || "#d9ff62";
        return (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: p.x - p.size / 2,
              top: p.y - p.size / 2,
              width: p.size,
              height: p.size,
              opacity: alpha,
              transform: `rotate(${p.rotation}deg) scale(${scale}) translate(${glitchX}px, ${glitchY}px)`,
              color,
              filter: `drop-shadow(0 0 4px ${color}88)`,
              willChange: "transform, opacity",
            }}
          >
            <Symbol style={{ width: "100%", height: "100%" }} color={color} />
          </div>
        );
      })}
    </div>
  );
}

function StatCard({icon:Icon, label, value, sub}) {
  return <div className="stat-card"><div className="stat-icon"><Icon size={17}/></div><div><div className="stat-label">{label}</div><div className="stat-value">{value}</div>{sub&&<div className="stat-sub">{sub}</div>}</div></div>
}

function Section({id, eyebrow, title, children}) {
  return <section id={id} className="section"><div className="section-head"><span>{eyebrow}</span><h2>{title}</h2></div>{children}</section>
}

function recentActivity(calendar = {}) {
  const today = new Date();
  return Array.from({length: 91}, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (90 - index));
    const key = Math.floor(date.setHours(0, 0, 0, 0) / 1000);
    return calendar[key] || 0;
  });
}

/* ─── Horizontal Animated Roadmap ─────────────────────────────────────── */
const ROADMAP_MILESTONES = [
  {
    id: "2006-primary",
    year: "2006",
    period: "CLASS 5",
    title: "Merit-Based Primary School Scholarship",
    org: "Primary Education Board, Bangladesh",
    category: "Academic Scholarship",
    icon: Award,
    color: "#38bdf8",
    badge: "BOARD SCHOLARSHIP",
    stoppageLabel: "Primary Merit",
    summary: "Awarded competitive government merit-based scholarship in the nationwide Class 5 primary education board examinations.",
    achievements: [
      "Awarded government merit-based scholarship in the Class 5 nationwide primary scholarship examination administered by the Primary Education Board.",
      "Achieved top percentile ranking in regional board talent assessments for foundational mathematics and analytical aptitude.",
      "Recognized for early scholastic discipline with sustained academic honors and stipend."
    ],
    tags: ["Primary Education Board", "Merit Scholarship", "Academic Distinction", "Class 5"]
  },
  {
    id: "2009-junior",
    year: "2009",
    period: "CLASS 8",
    title: "Junior School Merit-Based Scholarship",
    org: "Board of Intermediate & Secondary Education",
    category: "Academic Scholarship",
    icon: GraduationCap,
    color: "#a855f7",
    badge: "BOARD SCHOLARSHIP",
    stoppageLabel: "Junior Merit",
    summary: "Competitive merit-based scholarship awarded for academic excellence in Class 8 junior secondary examinations.",
    achievements: [
      "Earned competitive merit-based junior school scholarship in Class 8 under the Education Board.",
      "Demonstrated sustained scholastic distinction across science, mathematics, and analytical curriculum.",
      "Ranked among the high-achieving junior scholars in the regional talent pool."
    ],
    tags: ["Junior School Certificate", "Talent Pool Merit", "Science & Mathematics"]
  },
  {
    id: "2012-ssc",
    year: "2012",
    period: "CLASS 10 · SSC",
    title: "Secondary School Certificate (SSC) — GPA 5.0 (A+ in All Subjects) & Merit Scholarship",
    org: "Board of Intermediate & Secondary Education",
    category: "Board Exam Distinction",
    icon: Medal,
    color: "#22c55e",
    badge: "BOARD DISTINCTION",
    stoppageLabel: "SSC",
    summary: "Achieved maximum GPA 5.0 with A+ in all subjects and government merit-based board scholarship in the 2012 SSC examinations.",
    achievements: [
      "Achieved perfect Grade Point Average (GPA 5.0 / A+ in all subjects) in the national Secondary School Certificate (SSC) examination in 2012.",
      "Awarded prestigious government merit-based board scholarship.",
      "Demonstrated academic excellence in higher mathematics, physics, chemistry, biology, and core academic subjects."
    ],
    tags: ["GPA 5.0 (A+ in All)", "SSC Merit Scholarship", "Board Distinction", "Science Group"]
  },
  {
    id: "2014-hsc",
    year: "2014",
    period: "CLASS 12 · HSC",
    title: "Higher Secondary Certificate (HSC) — GPA 5.0 (A+ in All Subjects) & Merit Scholarship",
    org: "Board of Intermediate & Secondary Education",
    category: "Board Exam Distinction",
    icon: Sparkles,
    color: "#f59e0b",
    badge: "BOARD DISTINCTION",
    stoppageLabel: "HSC",
    summary: "Achieved perfect GPA 5.0 with A+ in all subjects in HSC 2014, earning competitive merit-based scholarship.",
    achievements: [
      "Secured maximum Grade Point Average (GPA 5.0 / A+ in all subjects) in the national Higher Secondary Certificate (HSC) examination in 2014.",
      "Awarded prestigious merit-based scholarship in 2014 by the Education Board.",
      "Earned competitive admission into the Institute of Information Technology at Jahangirnagar University."
    ],
    tags: ["GPA 5.0 (A+ in All)", "HSC Exam 2014", "Board Merit Scholarship", "Science Group"]
  },
  {
    id: "2015-2019-undergrad",
    year: "2015 – 2019",
    period: "UNDERGRADUATE & LEADERSHIP",
    title: "Joint Secretary, IEEE Computer Society & Programming Contest Finalist",
    org: "IEEE Computer Society JU Student Branch Chapter · Inter-University Contests",
    category: "Professional Leadership & Contests",
    icon: Users,
    color: "#d9ff62",
    badge: "LEADERSHIP & CONTESTS",
    stoppageLabel: "IEEE CS & Contests",
    summary: "Joint Secretary for IEEE Computer Society JU Chapter, driving women's empowerment in STEM and competing in premier IEEE programming events.",
    achievements: [
      "Joint Secretary, IEEE Computer Society (Jahangirnagar University Chapter): Spearheaded initiatives and programs aimed at empowering women, especially in STEM and computing disciplines where women are historically underrepresented.",
      "Conducted technical workshops, hands-on coding bootcamps, and seminars to help female students build programming skills, confidence, and pursue leadership positions.",
      "Competed in multiple inter-university programming contests for women and open university-wide contests, successfully advancing to the finals.",
      "Active participant and coordinator across premier IEEE competitions: IEEE Xtreme 24-Hour Programming, IEEE MadC (Mobile Application Development Contest), and IEEE CS BDC Summit 2019."
    ],
    tags: ["IEEE Computer Society", "Joint Secretary", "Women in STEM", "IEEE Xtreme", "Hackathons"]
  },
  {
    id: "2020-career",
    year: "2020",
    period: "CAREER START",
    title: "Software Engineer — Ecosoft BD & Smart Technologies",
    org: "Smarter Stock — Ecosoftbd · Smart Technologies BD. Ltd.",
    category: "Professional Experience",
    icon: Briefcase,
    color: "#38bdf8",
    badge: "CAREER MILESTONE",
    stoppageLabel: "Career Start",
    summary: "Began professional software engineering career in 2020, first at Ecosoftbd then at Smart Technologies BD, building AI-driven and enterprise systems.",
    achievements: [
      "Joined Smarter Stock — Ecosoftbd (Sept 2020) as a Software Engineer.",
      "Joined Smart Technologies BD. Ltd. (Dec 2020): Contributed to high-stakes, government-funded national infrastructure initiatives backed by total funding exceeding 100 Crore BDT (~$10M+ USD) from agencies including the World Meteorological Organization (WMO)."
    ],
    tags: ["Software Engineering", "Ecosoftbd", "Smart Technologies", "Computer Vision", "YOLO", "Odoo ERP", "Deep Learning"]
  },
  {
    id: "2021-publication",
    year: "2021",
    period: "RESEARCH & PUBLICATION",
    title: "Published Co-Author & Best Impact Award — Springer CCIS",
    org: "Springer, Cham · Communications in Computer and Information Science",
    category: "Peer-Reviewed Research",
    icon: BookOpen,
    color: "#f43f5e",
    badge: "PEER-REVIEWED PUBLICATION",
    stoppageLabel: "Springer Co-Author",
    summary: "Co-authored peer-reviewed book chapter in Springer CCIS and received the Best Impact Award.",
    achievements: [
      "Co-Author of peer-reviewed paper: 'COVID-Hero: Machine Learning Based COVID-19 Awareness Enhancement Mobile Game for Children', published as a book chapter in Communications in Computer and Information Science (CCIS), Springer, Cham.",
      "Honored with the Best Impact Award for meaningful real-world societal impact through intelligent interactive technology."
    ],
    tags: ["Co-Author", "Best Impact Award", "Springer CCIS", "Machine Learning", "Research Publication"]
  },
  {
    id: "2025-certifications",
    year: "2025",
    period: "CERTIFICATIONS",
    title: "Coursera AI/ML Specializations — DeepLearning.AI",
    org: "DeepLearning.AI · Coursera",
    category: "Professional Certifications",
    icon: Award,
    color: "#a855f7",
    badge: "CERTIFIED",
    stoppageLabel: "Learning & Certs",
    summary: "Completed industry-recognized AI/ML specializations on Coursera from DeepLearning.AI, covering machine learning, mathematics, and deep learning foundations.",
    achievements: [
      "Completed Mathematics for Machine Learning and Data Science Specialization (DeepLearning.AI / Coursera): Linear Algebra, Calculus for Machine Learning, and Probability & Statistics for Machine Learning.",
      "Completed Machine Learning Specialization (DeepLearning.AI / Coursera): Supervised Learning, Advanced Learning Algorithms, and Unsupervised Learning, Recommenders & Reinforcement Learning.",
      "Achieved HackerRank Software Engineer Role Certification — verified software engineering competency across algorithms, data structures, and problem solving."
    ],
    tags: ["DeepLearning.AI", "Coursera", "Machine Learning", "Math for ML", "Calculus", "HackerRank Certified"]
  },
  {
    id: "2026-milestones",
    year: "2026",
    period: "2026 — HIGHLIGHTS",
    title: "Admissions & Recognition",
    org: "University of Rochester · UB · Stony Brook · HackerRank",
    category: "Graduate Admissions & Recognition",
    icon: GraduationCap,
    color: "#f59e0b",
    badge: "MERIT SCHOLARSHIP",
    stoppageLabel: "2026",
    summary: "Admitted to three prestigious US universities for MS in Computer Science with merit-based scholarships, and achieved Top 22% global ranking in HackerRank Orchestrate.",
    achievements: [
      "Ranked #57 out of 1,241 participants in the ARC White-Box Estimation Challenge 2026 (AIcrowd, Phase 2) — a \$150K+ AI safety competition by the Alignment Research Center, tasked with analytically predicting neural network activations directly from weights, without running the network.",
      "Ranked Top 22% globally in HackerRank Orchestrate (Oct 2026) — a competitive ranking among software engineers worldwide.",
      "Admitted to MS in Computer Science programs at the University of Rochester, University at Buffalo, and Stony Brook University — all with merit-based scholarships.",
      "Ranked Top 31% globally in HackerRank Orchestrate (Sep 2026) — a competitive ranking among software engineers worldwide.",
    ],
    tags: ["MS Computer Science", "University of Rochester", "University at Buffalo", "Stony Brook University", "Merit Scholarship", "HackerRank Orchestrate", "Top 31%", "Top 22%", "ARC Challenge", "AIcrowd", "AI Safety", "#57"]
  }
];

function HorizontalRoadmap() {
  const [activeIndex, setActiveIndex] = useState(0); // Always default point is the first one (index 0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true); // Auto drive mode ON by default
  const trackRef = useRef(null);
  const stoppageRefs = useRef([]);
  const isInitialMount = useRef(true);

  const current = ROADMAP_MILESTONES[activeIndex];
  const total = ROADMAP_MILESTONES.length;

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % total);
    }, 4200);
    return () => clearInterval(timer);
  }, [isAutoPlaying, total]);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      if (trackRef.current) {
        trackRef.current.scrollLeft = 0;
      }
      return;
    }
    const node = stoppageRefs.current[activeIndex];
    const container = trackRef.current;
    if (node && container) {
      const targetScroll = node.offsetLeft - (container.clientWidth / 2) + (node.clientWidth / 2);
      container.scrollTo({
        left: Math.max(0, targetScroll),
        behavior: "smooth"
      });
    }
  }, [activeIndex]);

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setActiveIndex(prev => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setActiveIndex(prev => (prev + 1) % total);
  };

  const handleSelectNode = (idx) => {
    setIsAutoPlaying(false);
    setActiveIndex(idx);
  };

  // Node percentage along the road track
  const nodePercent = (activeIndex / (total - 1)) * 84 + 8; // 8% to 92%

  return (
    <div className="roadmap-wrapper">
      {/* Top Controls Header */}
      <div className="roadmap-controls-bar">
        <div className="roadmap-meta-info">
          <span className="roadmap-badge-live">
            <span className="live-dot" /> MILESTONE JOURNEY &amp; ACHIEVEMENTS
          </span>
          <span className="roadmap-instructions">Click any checkpoint or drive across milestones</span>
        </div>

        <div className="roadmap-nav-actions">
          <button 
            type="button"
            className={`roadmap-play-btn ${isAutoPlaying ? "active" : ""}`}
            onClick={() => setIsAutoPlaying(p => !p)}
            title={isAutoPlaying ? "Pause auto-drive" : "Auto-drive journey"}
          >
            {isAutoPlaying ? <Pause size={13} /> : <Play size={13} />}
            <span>{isAutoPlaying ? "PAUSE TOUR" : "AUTO DRIVE"}</span>
          </button>
          <div className="roadmap-stepper-btns">
            <button 
              type="button" 
              className="roadmap-arrow-btn" 
              onClick={handlePrev} 
              aria-label="Previous milestone"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="roadmap-step-counter">
              <b>{String(activeIndex + 1).padStart(2, "0")}</b> / {String(total).padStart(2, "0")}
            </span>
            <button 
              type="button" 
              className="roadmap-arrow-btn" 
              onClick={handleNext} 
              aria-label="Next milestone"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Road Track Viewport */}
      <div className="roadmap-viewport" ref={trackRef}>
        <div className="roadmap-track">
          {/* Top Year Badges Row */}
          <div className="roadmap-years-row">
            {ROADMAP_MILESTONES.map((item, idx) => {
              const isActive = idx === activeIndex;
              const pct = (idx / (total - 1)) * 84 + 8;
              return (
                <div 
                  key={`year-${item.id}`}
                  className={`roadmap-year-anchor ${isActive ? "active" : ""}`}
                  style={{ left: `${pct}%` }}
                  onClick={() => handleSelectNode(idx)}
                >
                  <span className="roadmap-phase-tag">{item.period}</span>
                  <span 
                    className="roadmap-year-pill" 
                    style={{ 
                      borderColor: isActive ? item.color : undefined, 
                      color: isActive ? item.color : undefined,
                      boxShadow: isActive ? `0 0 16px ${item.color}44` : undefined
                    }}
                  >
                    {item.year}
                  </span>
                </div>
              );
            })}
          </div>

          {/* The Horizontal Road Bed */}
          <div className="roadmap-road-bed">
            <div className="road-curb road-curb-top" />
            <div className="road-dashed-line" />
            <div className="road-curb road-curb-bottom" />

            {/* Moving Traveler Vehicle */}
            <div 
              className="roadmap-vehicle-indicator"
              style={{ left: `${nodePercent}%` }}
            >
              <div className="vehicle-capsule">
                <div className="vehicle-headlight-beam" />
                <Car size={15} className="vehicle-icon" />
                <span className="vehicle-ping" />
              </div>
              <div className="vehicle-label">{current.year}</div>
            </div>

            {/* Checkpoint / Stoppage Nodes */}
            {ROADMAP_MILESTONES.map((item, idx) => {
              const IconComp = item.icon;
              const isActive = idx === activeIndex;
              const isPassed = idx <= activeIndex;
              const pct = (idx / (total - 1)) * 84 + 8;
              return (
                <button
                  key={`node-${item.id}`}
                  ref={el => stoppageRefs.current[idx] = el}
                  type="button"
                  className={`roadmap-stoppage-node ${isActive ? "active" : ""} ${isPassed ? "passed" : ""}`}
                  style={{ left: `${pct}%`, "--node-color": item.color }}
                  onClick={() => handleSelectNode(idx)}
                  aria-label={`${item.year} - ${item.title}`}
                >
                  {isActive && (
                    <>
                      <span className="stoppage-ripple r1" />
                      <span className="stoppage-ripple r2" />
                    </>
                  )}
                  <div className="stoppage-pin">
                    <IconComp size={15} />
                  </div>
                  <span className="stoppage-seq">{String(idx + 1).padStart(2, "0")}</span>
                </button>
              );
            })}
          </div>

          {/* Bottom Stoppage Labels Row */}
          <div className="roadmap-labels-row">
            {ROADMAP_MILESTONES.map((item, idx) => {
              const isActive = idx === activeIndex;
              const pct = (idx / (total - 1)) * 84 + 8;
              return (
                <div
                  key={`label-${item.id}`}
                  className={`roadmap-label-anchor ${isActive ? "active" : ""}`}
                  style={{ left: `${pct}%` }}
                  onClick={() => handleSelectNode(idx)}
                >
                  <span className="stoppage-short-label">{item.stoppageLabel}</span>
                  <span className="stoppage-cat-text">{item.category}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Milestone Achievement Details Card */}
      <div className="roadmap-detail-card" key={current.id}>
        <div className="rd-card-header">
          <div className="rd-badges-group">
            <span className="rd-period-badge">{current.period}</span>
            <span className="rd-year-badge" style={{ borderColor: `${current.color}66`, color: current.color }}>
              {current.year}
            </span>
            <span className="rd-category-badge">{current.category}</span>
          </div>
          <div className="rd-checkpoint-num">
            CHECKPOINT {String(activeIndex + 1).padStart(2, "0")} OF {String(total).padStart(2, "0")}
          </div>
        </div>

        <div className="rd-card-main">
          <h3 className="rd-title">{current.title}</h3>
          <div className="rd-org-sub">
            <span className="rd-org-dot" style={{ backgroundColor: current.color }} />
            <span>{current.org}</span>
          </div>
          <p className="rd-summary">{current.summary}</p>

          <div className="rd-list-heading">
            <span className="rd-list-icon"><Medal size={14} /></span>
            <span>ACHIEVEMENTS &amp; KEY CONTRIBUTIONS</span>
          </div>

          <ul className="rd-achievements-list">
            {current.achievements.map((item, i) => (
              <li key={i}>
                <span className="rd-bullet-icon" style={{ color: current.color }}>
                  <CheckCircle2 size={15} />
                </span>
                <span className="rd-bullet-text">{item}</span>
              </li>
            ))}
          </ul>

          <div className="rd-tags-wrap">
            {current.tags.map((tag, i) => (
              <span key={i} className="rd-tag">#{tag}</span>
            ))}
          </div>
        </div>

        <div className="rd-card-footer">
          <button 
            type="button"
            className="rd-nav-btn prev"
            onClick={handlePrev}
          >
            <ChevronLeft size={15} />
            <span>PREVIOUS CHECKPOINT</span>
          </button>
          
          <div className="rd-quick-timeline">
            {ROADMAP_MILESTONES.map((m, i) => (
              <button
                key={m.id}
                type="button"
                className={`rd-dot-pill ${i === activeIndex ? "active" : ""}`}
                style={{ "--dot-color": m.color }}
                onClick={() => handleSelectNode(i)}
                title={`${m.year} · ${m.stoppageLabel}`}
              >
                <span>{m.year}</span>
              </button>
            ))}
          </div>

          <button 
            type="button"
            className="rd-nav-btn next"
            onClick={handleNext}
          >
            <span>NEXT CHECKPOINT</span>
            <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

const researchTopics = ["Multimodal Intelligence", "Acoustic & Spatial Reasoning", "Adaptive Learning Systems"];

function ResearchFocus() {
  const [selected, select] = useState(null);
  const subject = selected ? "Research collaboration — " + selected : "Research collaboration";
  return <aside className="research-focus" aria-label="Current Research">
    <h2>Current Research</h2>
    <div className="research-themes" role="group" aria-label="Choose a topic for your email">
      {researchTopics.map((topic, index) => (
        <button key={topic} type="button" aria-pressed={selected === topic}
          title="Select as email subject" onClick={() => select(selected === topic ? null : topic)}>
          <svg viewBox="0 0 60 32" aria-hidden="true">
            {Array.from({length: 15}, (_, i) => (
              <rect key={i} x={i*4} y="2" width="2" height="28" rx="1"
                style={{"--wave": .18 + .82 * Math.abs(Math.sin((i+1)*[.42,.77,.23][index])), animationDelay: `${-i*.11}s`}}/>
            ))}
          </svg>
          {topic}
        </button>
      ))}
    </div>
    <p>I am conducting independent research in acoustic and spatial intelligence, multimodal reasoning, and adaptive learning systems, with a focus on developing computationally efficient and context-aware AI.</p>
    <strong>Open to research collaborations and intellectual exchange.</strong>
    <div className="research-links">
      <a href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}`}>Email me <ArrowUpRight size={16}/></a>
      <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16}/></a>
    </div>
  </aside>
}

function App(){
  const [active, setActive] = useState("home");
  const [expanded, setExpanded] = useState(null);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [projectPage, setProjectPage] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [deepml, setDeepml] = useState({ solved: 5, easyPercent: 40, mediumPercent: 60, hardPercent: 0, flameScore: 95, streak: 0 });
  const [tensortonic, setTensortonic] = useState({ username: "anikajerin2", name: "Anika Jerin", rank: 44284, solved: 0, easy: 0, medium: 0, hard: 0, totalEasy: 481, totalMedium: 510, totalHard: 207, badgesEarned: 0, badgesTotal: 64 });
  const [gh, setGh] = useState({
    public_repos: 37,
    followers: 1,
    following: 2
  });
  const [lc, setLc] = useState({
    totalSolved: 67,
    easySolved: 45,
    mediumSolved: 19,
    hardSolved: 3,
    ranking: 2232254,
    contestRating: 1490,
    globalRanking: null,
    attendedContests: 2,
    badges: [
      {
        displayName: "Data Structure I",
        icon: "https://assets.leetcode.com/static_assets/others/DS_I.png"
      }
    ],
    contest: { rating: 1490, attendedContestsCount: 2, globalRanking: null },
  });
  const [hr, setHr] = useState({
    solved: 23,
    stars: 3,
    points: 236,
    badges: [{ badge_name: "Problem Solving", stars: 3, points: 236, solved: 23 }],
    certifications: [
      { title: "Software Engineer", role: "Role Verified", kind: "CERTIFICATION" },
      { title: "Orchestrate", role: "Certified", kind: "CERTIFICATION" }
    ],
    orchestrate: {
      edition: "Sep 2026",
      rank: "#924",
      percentile: "Top 31%"
    }
  });
  const [syncedAt, setSyncedAt] = useState(null);
  const [lcCalendar, setLcCalendar] = useState({});

  useEffect(()=>{
    const obs = new IntersectionObserver(es=>{
      if (window.scrollY < 120) {
        setActive("home");
        return;
      }
      const visible = es.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
      if(visible) setActive(visible.target.id);
    }, {rootMargin:"-30% 0px -55% 0px", threshold:[.05,.2,.5]});
    document.querySelectorAll("section[id]").forEach(s=>obs.observe(s));

    const handleScroll = () => {
      if (window.scrollY < 120) {
        setActive("home");
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // On load or refresh near top, ensure home is active and strip any leftover hash
    if (window.scrollY < 120) {
      setActive("home");
      if (window.location.hash === "#roadmap") {
        window.history.replaceState(null, "", window.location.pathname);
      }
    }

    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  },[]);

  useEffect(()=>{
    const cards = document.querySelectorAll(".project");
    const observer = new IntersectionObserver(entries=>entries.forEach(entry=>{
      if (entry.isIntersecting) { entry.target.classList.add("in-view"); observer.unobserve(entry.target); }
    }), {threshold:.16});
    cards.forEach(card=>observer.observe(card));
    return ()=>observer.disconnect();
  },[]);

  useEffect(()=>{
    let lastSnapshot = null;
    let active = true;
    const fetchLiveData = async () => {
      try {
        let r = await fetch("./live-data.json", { cache: "no-cache" });
        if (!r.ok) r = await fetch(`${import.meta.env.BASE_URL}live-data.json`, { cache: "no-cache" });
        if (r.ok) {
          const data = await r.json();
          if (!active || !data.updatedAt || data.updatedAt === lastSnapshot) return;
          lastSnapshot = data.updatedAt;
          if (data.github) setGh(data.github);
          if (data.leetcode?.totalSolved != null) setLc(data.leetcode);
          if (data.deepml) setDeepml(data.deepml);
          if (data.tensortonic) setTensortonic(data.tensortonic);
          if (data.hackerrank) setHr(data.hackerrank);
          if (data.updatedAt) setSyncedAt(data.updatedAt);
        }
      } catch (_) {}
    };
    fetchLiveData();
    const profileRefresh = window.setInterval(fetchLiveData, 60_000);

    // Real-time LeetCode fetch via fast CORS proxy
    const lcUser = "AnikaJerin";
    const tryLCApis = async () => {
      try {
        const r = await fetch(`https://leetcode-api-faisalshohag.vercel.app/${lcUser}`);
        if (r.ok) {
          const d = await r.json();
          if (d && (d.totalSolved !== undefined || d.easySolved !== undefined)) {
            setLc(prev => ({
              ...prev,
              totalSolved: d.totalSolved ?? prev.totalSolved ?? 67,
              easySolved: d.easySolved ?? prev.easySolved ?? 45,
              mediumSolved: d.mediumSolved ?? prev.mediumSolved ?? 19,
              hardSolved: d.hardSolved ?? prev.hardSolved ?? 3,
              ranking: d.ranking ?? prev.ranking ?? 2232254,
              contestRating: prev.contestRating ?? 1490,
              globalRanking: prev.globalRanking ?? null,
              badges: (d.badges && d.badges.length) ? d.badges : (prev.badges && prev.badges.length ? prev.badges : [{ displayName: "Data Structure I", icon: "https://assets.leetcode.com/static_assets/others/DS_I.png" }]),
            }));
            if (d.submissionCalendar) {
              setLcCalendar(typeof d.submissionCalendar === "string"
                ? JSON.parse(d.submissionCalendar)
                : d.submissionCalendar);
            }
            return;
          }
        }
      } catch (_) {}

      try {
        const r = await fetch(`https://alfa-leetcode-api.onrender.com/${lcUser}/solved`);
        if (r.ok) {
          const d = await r.json();
          if (d?.solvedProblem !== undefined) {
            setLc(prev => ({
              ...prev,
              totalSolved: d.solvedProblem || 67,
              easySolved: d.easySolved || 45,
              mediumSolved: d.mediumSolved || 19,
              hardSolved: d.hardSolved || 3,
            }));
          }
        }
      } catch (_) {}
    };
    tryLCApis();

    // Real-time HackerRank fetch
    const hrUser = "anikajerin2";
    const tryHRApis = async () => {
      try {
        const r = await fetch(`https://corsproxy.io/?url=https%3A%2F%2Fwww.hackerrank.com%2Frest%2Fhackers%2F${hrUser}%2Fbadges`);
        if (r.ok) {
          const d = await r.json();
          if (Array.isArray(d?.models)) {
            const solved = d.models.reduce((acc, m) => acc + (m.solved || 0), 0);
            const totalStars = d.models.reduce((acc, m) => acc + (m.stars || 0), 0);
            const totalPoints = d.models.reduce((acc, m) => acc + (m.current_points || m.total_points || 0), 0);
            setHr(prev => ({
              ...prev,
              solved: solved || prev.solved || 23,
              stars: totalStars || prev.stars || 3,
              points: totalPoints || prev.points || 236,
              badges: d.models.length ? d.models : prev.badges
            }));
          }
        }
      } catch (_) {}
    };
    tryHRApis();

    fetch("https://api.github.com/users/AnikaJerin")
      .then(r=>r.ok?r.json():null).then(x=>x&&setGh(x)).catch(()=>{});
    return () => {
      active = false;
      window.clearInterval(profileRefresh);
    };
  },[]);

  const nav = ["home","work","projects","research","problem-solving","roadmap","skills","about"];
  const activity = recentActivity(lcCalendar);
  const maxActivity = Math.max(...activity, 1);
  const solved = lc?.totalSolved || 0;
  const totalCombinedSolved = (lc?.totalSolved || 67) + (deepml?.solved || 0) + (hr?.solved || 23);
  const achievements = [
    ...(lc?.badges || []).map(b=>({kind:"LEETCODE BADGE", title:b.displayName, icon:b.icon})),
    ...(hr?.badges || []).map(b=>({kind:"HACKERRANK BADGE", title:`${b.badge_name || "Problem Solving"} · ${b.stars || 3}★`, icon:null})),
    ...(hr?.certifications || []).map(c=>({kind:"CERTIFICATION", title:`${c.title} · ${c.role}`, icon:null})),
    {kind:"ORCHESTRATE", title:"Top 22% orch. OCT", icon:null},
    ...(lc?.contestRating || lc?.contest?.rating ? [{kind:"LEETCODE CONTEST", title:`Rating ${Math.round(lc?.contestRating || lc?.contest?.rating)} · ${lc?.globalRanking ? `Global Rank #${lc.globalRanking.toLocaleString()}` : `${lc?.attendedContests || 2} contests attended`}`}]:[]),
    ...(deepml?.flameScore !== undefined ? [{kind:"DEEP-ML", title:`${deepml.flameScore} Flame Score · ${deepml.streak || 0} day streak`}]:[]),
    ...(tensortonic?.rank ? [{kind:"TENSORTONIC", title:`Public rank #${tensortonic.rank.toLocaleString()}`}]:[])
  ];
  return <div>
    <IconRain />
    <CursorGlitch />
    <div className="grain"/>
    <header className="nav">
      <a href="#home" className="brand">AJ<span>.</span></a>
      <nav>{nav.map(x=><a key={x} className={active===x?"active":""} href={"#"+x} onClick={()=>setMenuOpen(false)}>{x.replace("-", " ")}</a>)}</nav>
      <a className="contact-pill" href={`mailto:${PROFILE.email}`}>Let's talk <ArrowUpRight size={14}/></a>
      <button className="hamburger" aria-label="Menu" onClick={()=>setMenuOpen(o=>!o)}>
        <span/><span/><span/>
      </button>
    </header>
    {menuOpen && <div className="mobile-nav" onClick={()=>setMenuOpen(false)}>
      {nav.map(x=><a key={x} href={"#"+x} className={active===x?"active":""}>{x.replace("-", " ")}</a>)}
      <a href={`mailto:${PROFILE.email}`} className="mobile-nav-cta">Let's talk</a>
    </div>}

    <main>
      <section id="home" className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="dot"/> SOFTWARE ENGINEER · AI ENGINEER</div>
          <HeroHeading />
          <p className="hero-text">
            I'm {PROFILE.name}, a software engineer with 5+ years building intelligent, scalable products across Computer Vision, Deep Learning, Odoo ERP, and full-stack engineering.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore my work <ArrowDown size={16}/></a>
            <a className="button ghost" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a>
            <a className="button ghost" href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={14}/></a>
            <a className="button ghost" href={`${import.meta.env.BASE_URL}Syeda-Anika-Jerin-Resume.pdf`} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={16}/></a>
            <a className="button ghost" href={`mailto:${PROFILE.email}`}>Contact me <Mail size={16}/></a>
          </div>
          <div className="hero-mini">
            <span className="hero-tag hero-tag-ai">AI</span>
            <span className="hero-tag hero-tag-swe">SWE (FULL-STACK)</span>
            <span className="hero-tag hero-tag-research">RESEARCH</span>
            <span className="hero-tag hero-tag-odoo">ODOO ERP</span>
          </div>
          <div className="hero-references">
            <span className="hero-ref-label"><span className="dot"/>REFERENCES AVAILABLE FROM</span>
            <div className="hero-ref-list">
              <div className="hero-ref-item">M. Shamim Kaiser, PhD <em>— Prof., IIT, Jahangirnagar University</em></div>
              <div className="hero-ref-item">Md. Whaiduzzaman, PhD <em>— Research Fellow, QUT &amp; Prof. on Leave, IIT, JU</em></div>
              <div className="hero-ref-item">Zamshed Chowdhury, PhD <em>— ASIC Engineer, Meta &amp; Lecturer on Leave, IIT, JU</em></div>
              <div className="hero-ref-item">Mostofa Zaman <em>— Head of Software Development, Smart Technologies BD Ltd.</em></div>
            </div>
          </div>
        </div>

        <ResearchFocus />
      </section>

      <div className="ticker">
        <div className="ticker-track">
          <div className="ticker-group">
            <span>SOFTWARE ENGINEERING <b>✦</b></span>
            <span>AI & MACHINE LEARNING <b>✦</b></span>
            <span>COMPUTER VISION PIPELINES <b>✦</b></span>
            <span>GEOSPATIAL & METEOROLOGICAL DATA <b>✦</b></span>
            <span>HCI & INTERACTIVE 3D <b>✦</b></span>
            <span>ENTERPRISE ERP & APIS <b>✦</b></span>
            <span>ALGORITHMIC PROBLEM SOLVING <b>✦</b></span>
          </div>
          <div className="ticker-group" aria-hidden="true">
            <span>SOFTWARE ENGINEERING <b>✦</b></span>
            <span>AI & MACHINE LEARNING <b>✦</b></span>
            <span>COMPUTER VISION PIPELINES <b>✦</b></span>
            <span>GEOSPATIAL & METEOROLOGICAL DATA <b>✦</b></span>
            <span>HCI & INTERACTIVE 3D <b>✦</b></span>
            <span>ENTERPRISE ERP & APIS <b>✦</b></span>
            <span>ALGORITHMIC PROBLEM SOLVING <b>✦</b></span>
          </div>
        </div>
      </div>

      <section className="stats">
        <StatCard icon={Code2} label="Engineering" value="5+ years" sub="Production software & AI"/>
        <StatCard icon={BrainCircuit} label="Focus" value="AI + SWE" sub="Production & research"/>
        <StatCard icon={Github} label="GitHub" value={`${gh?.public_repos ?? 37} repos`} sub="Live public repositories"/>
        <StatCard icon={Trophy} label="Problem Solving" value={totalCombinedSolved >= 1000 ? `${(totalCombinedSolved / 1000).toFixed(totalCombinedSolved % 1000 === 0 ? 0 : 1)}k+` : totalCombinedSolved} sub="LeetCode · Codeforces · HackerRank"/>
      </section>

      <Section id="work" eyebrow="01 — EXPERIENCE" title={<><ZebraWord text="Production engineering" />, not just prototypes.</>}>
        <div className="experience-grid">
          {experience.map((e, i) => (
            <article className="exp" key={i}>
              <div className="exp-period">
                <CalendarDays size={13} className="exp-date-icon" />
                <span>{e.period}</span>
              </div>
              <div className="exp-body">
                <div className="exp-header">
                  <h3>{e.role}</h3>
                  <div className="exp-meta">
                    <span className="exp-company">
                      <Building2 size={13} /> {e.company}
                    </span>
                    {e.location && (
                      <span className="exp-location">
                        <MapPin size={13} /> {e.location}
                      </span>
                    )}
                  </div>
                </div>
                <ul>
                  {e.points.map((p, pIdx) => (
                    <li key={pIdx}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="projects" eyebrow="02 — SELECTED PROJECTS" title={<><ZebraWord text="Featured" /> Work & <ZebraWord text="Technical" /> Deep Dives.</>}>
        <div className="project-grid">
          {orderedProjects.slice((projectPage - 1) * 6, projectPage * 6).map((p, i) => {
            return (
              <article
                className="project-card"
                key={p.title}
                onClick={() => setSelectedCaseStudy(p)}
              >
                <div className="project-card-top">
                  <div
                    className="project-icon-box"
                    style={{
                      background: p.iconBg,
                      borderColor: p.iconBorder,
                      color: p.iconColor,
                    }}
                  >
                    <ProjectCardIcon icon={p.icon} />
                  </div>
                  <ProjectBadge type={p.badgeType} label={p.badgeText} />
                </div>

                <div className="project-card-middle">
                  <div className="project-sub-type">{p.subCategory}</div>
                  <h3 className="project-card-title">{p.title}</h3>
                  <p className="project-card-desc">{p.desc}</p>
                </div>

                <div className="project-card-bottom">
                  <div className="project-tags">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>

                  <button
                    className="project-card-link"
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCaseStudy(p);
                    }}
                  >
                    <span>{p.actionText || "View case study"}</span>
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Pagination Bar */}
        <div className="project-pagination">
          <button
            className="pagination-btn pagination-arrow"
            disabled={projectPage === 1}
            onClick={() => {
              setProjectPage((p) => Math.max(1, p - 1));
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            aria-label="Previous Page"
          >
            <ChevronLeft size={16} />
          </button>

          {Array.from({ length: Math.ceil(orderedProjects.length / 6) }, (_, idx) => idx + 1).map((pageNum) => (
            <button
              key={pageNum}
              className={`pagination-btn pagination-num ${projectPage === pageNum ? "active" : ""}`}
              onClick={() => {
                setProjectPage(pageNum);
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {pageNum}
            </button>
          ))}

          <button
            className="pagination-btn pagination-arrow"
            disabled={projectPage === Math.ceil(orderedProjects.length / 6)}
            onClick={() => {
              setProjectPage((p) => Math.min(Math.ceil(orderedProjects.length / 6), p + 1));
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            aria-label="Next Page"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </Section>

      <Section id="research" eyebrow="03 — RESEARCH" title={<>Where <ZebraWord text="experimentation" /> becomes <ZebraWord text="understanding." /></>}>

        <div className="pub-section">
          <div className="pub-section-label"><span className="dot"/>CONFERENCE PAPER</div>
          <div className="pub-card">
            <div className="pub-card-left">
              <div className="pub-type-badge">PUBLISHED</div>
              <div className="pub-title">COVID-Hero: Machine Learning Based COVID-19 Awareness Enhancement Mobile Game for Children</div>
              <div className="pub-author-role">Co-Author</div>
              <div className="pub-meta">
                <span className="pub-publisher">Springer, Cham · CCIS Book Chapter</span>
                <span className="pub-dot">·</span>
                <span className="pub-date">Jul 27, 2021</span>
              </div>
            </div>
            <div className="pub-card-right">
              <BookOpen size={22}/>
            </div>
          </div>
          <div className="stay-tuned-strip">
            <div className="st-pulse"><span/><span/><span/></div>
            <div className="st-text">
              <span className="st-label">STAY TUNED</span>
              <span className="st-sub">Stay tuned for more</span>
            </div>
            <div className="st-dots">
              <span className="st-dot-anim" style={{animationDelay:'0s'}}/>
              <span className="st-dot-anim" style={{animationDelay:'.3s'}}/>
              <span className="st-dot-anim" style={{animationDelay:'.6s'}}/>
            </div>
          </div>
        </div>
      </Section>

      <Section id="problem-solving" eyebrow="04 — PROBLEM SOLVING" title={<>I train the same muscle I use to <ZebraWord text="build systems." /></>}>
        <div className="cp-compact">
          <article className="account-card leetcode-card">
            <div className="account-top"><span><CircleCheckBig size={16}/> LEETCODE</span><a href={PROFILE.leetcode} target="_blank" rel="noreferrer"><ArrowUpRight size={17}/></a></div>
            <div className="account-stats">
              <div className="account-main"><strong>{solved || 67}</strong><small>PROBLEMS SOLVED</small></div>
              <div className="mini-splits"><span>E <b>{lc?.easySolved ?? 45}</b></span><span>M <b>{lc?.mediumSolved ?? 19}</b></span><span>H <b>{lc?.hardSolved ?? 3}</b></span></div>
            </div>
            <div className="mini-graph leet-graph">{activity.slice(-49).map((count,i)=><i key={i} style={{height:`${Math.max(10, (count / maxActivity) * 100)}%`}} title={`${count} LeetCode submission${count === 1 ? "" : "s"}`}/>)}</div>
            <div className="account-foot">
              <span>Rating {lc?.contestRating || lc?.contest?.rating || 1490} · {lc?.attendedContests || lc?.contest?.attendedContestsCount || 2} contests</span>
              <span title={lc?.badges?.[0]?.displayName || "Data Structure I"}>{lc?.badges?.length || 1} badge{lc?.badges?.length === 1 ? "" : "s"}</span>
            </div>
          </article>

          <article className="account-card deepml-card">
            <div className="account-top"><span><BrainCircuit size={16}/> DEEP-ML</span><a href={PROFILE.deepml} target="_blank" rel="noreferrer"><ArrowUpRight size={17}/></a></div>
            <div className="account-stats">
              <div className="account-main"><strong>{deepml?.solved ?? "—"}</strong><small>PROBLEMS SOLVED</small></div>
              <div className="mini-splits"><span>FLAME <b>{deepml?.flameScore ?? "—"}</b></span><span>STREAK <b>{deepml?.streak ?? 0}d</b></span></div>
            </div>
            <div className="mini-graph deepml-graph">{[["Easy", deepml?.easyPercent], ["Medium", deepml?.mediumPercent], ["Hard", deepml?.hardPercent]].map(([label,value])=><i key={label} style={{height:`${Math.max(8, Number(value) || 0)}%`}} title={`${label}: ${value ?? 0}%`} />)}</div>
            <div className="account-foot"><span>E {deepml?.easyPercent ?? "—"}% · M {deepml?.mediumPercent ?? "—"}% · H {deepml?.hardPercent ?? "—"}%</span><span>Live profile</span></div>
          </article>

          <article className="account-card tensortonic-card">
            <div className="account-top"><span><Sparkles size={16}/> TENSORTONIC</span><a href={PROFILE.tensortonic} target="_blank" rel="noreferrer"><ArrowUpRight size={17}/></a></div>
            <div className="account-stats">
              <div className="account-main"><strong>{tensortonic?.solved ?? "—"}</strong><small>PROBLEMS SOLVED</small></div>
              <div className="mini-splits"><span>RANK <b>#{tensortonic?.rank?.toLocaleString() || "—"}</b></span><span>BADGES <b>{tensortonic?.badgesEarned ?? 0}/{tensortonic?.badgesTotal ?? 64}</b></span></div>
            </div>
            <div className="tt-breakdown"><span><b>{tensortonic?.easy ?? 0}</b>/{tensortonic?.totalEasy ?? 481}<small>Easy</small></span><span><b>{tensortonic?.medium ?? 0}</b>/{tensortonic?.totalMedium ?? 510}<small>Medium</small></span><span><b>{tensortonic?.hard ?? 0}</b>/{tensortonic?.totalHard ?? 207}<small>Hard</small></span></div>
            <div className="account-foot"><span>@{tensortonic?.username || "anikajerin2"}</span></div>
          </article>

          <article className="account-card hackerrank-card">
            <div className="account-top"><span><Terminal size={16}/> HACKERRANK</span><a href={PROFILE.hackerrank} target="_blank" rel="noreferrer"><ArrowUpRight size={17}/></a></div>
            <div className="account-stats">
              <div className="account-main"><strong>{hr?.solved ?? 23}</strong><small>PROBLEMS SOLVED</small></div>
              <div className="mini-splits"><span>STARS <b>{hr?.stars ?? 3}★</b></span><span>POINTS <b>{hr?.points ?? 236}</b></span></div>
            </div>
            <div className="mini-graph hr-graph">
              {[4,7,3,9,5,8,12,6,10,14,8,11,15,9,13,7,12,16,10,14,18,12,15].map((val,i)=><i key={i} style={{height:`${Math.min(100, Math.max(12, val * 5.5))}%`}} title={`${val} challenges solved`}/>)}
            </div>
            <div className="account-foot">
              <span>Top 22% orch. OCT</span>
              <span>{hr?.certifications?.length || 2} Certifications · {hr?.badges?.length || 1} Badge</span>
            </div>
          </article>
        </div>
        <div className="achievements-strip"><div className="strip-title"><Medal size={16}/><span>LIVE ACHIEVEMENTS</span></div><div className="achievements-scroll">{achievements.length ? achievements.map((item,i)=><div className="achievement-pill" key={`${item.title}-${i}`}>{item.icon ? <img src={item.icon} alt=""/> : <Trophy size={15}/>}<span>{item.kind}</span><b>{item.title}</b></div>) : <p className="empty-state">New badges and contest milestones appear here automatically.</p>}</div></div>
        <div className="solve-focus"><span><Terminal size={16}/> DSA</span><span>Arrays</span><span>Binary Search</span><span>Graphs</span><span>DP</span><span>Trees</span><span>Greedy</span><span>Math</span><span>Recursion</span></div>
      </Section>

      <Section id="roadmap" eyebrow="05 — TIMELINE & ACHIEVEMENTS" title={<>Milestones of <ZebraWord text="leadership," /> merit &amp; <ZebraWord text="impact." /></>}>
        <HorizontalRoadmap />
      </Section>

      <section id="skills" className="section skills-section-wrap">
        <div className="section-head">
          <span>06 — TECH STACK</span>
          <h2 className="skills-main-title">My <span className="skills-gradient-title">Skills</span></h2>
        </div>
        <SkillGlobe />
        <div className="skills skills-text-breakdown">
          {skills.map(([a,b])=><div key={a}><span>{a}</span><p>{b}</p></div>)}
        </div>

      </section>

      <Section id="about" eyebrow="07 — ABOUT" title={<>Let's build something <ZebraWord text="worth remembering." /></>}>
        <div className="about-grid"><p className="about-lead">My work sits at the intersection of <em><ZebraWord text="software engineering, multimodal AI for medical imaging, geospatial systems, and human-computer interaction." isYellow={true} /></em></p><div className="about-copy"><p>I enjoy taking a problem from data and model experimentation through backend services, integration, visualization, and a usable product.</p><p>My professional work includes government and enterprise systems, computer vision, meteorological data platforms, ERP integration, ML experimentation, and REST APIs.</p><div className="about-links"><a href={PROFILE.linkedin} target="_blank"><Linkedin/> LinkedIn</a><a href={PROFILE.medium} target="_blank"><BookOpen/> Medium</a><a href={`mailto:${PROFILE.email}`}><Mail/> Email</a></div></div></div>
      </Section>


    </main>
    <footer>
      <span>© {new Date().getFullYear()} {PROFILE.name}</span>
      <a href="#home" aria-label="Back to top" title="Back to top"><ArrowUp size={15}/></a>
    </footer>
    {selectedCaseStudy && <CaseStudyModal project={selectedCaseStudy} onClose={() => setSelectedCaseStudy(null)} />}
  </div>
}

createRoot(document.getElementById("root")).render(<App/>);
