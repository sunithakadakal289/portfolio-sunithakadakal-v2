export const profile = {
  name: "Sunitha Kadakal",
  role: "AI / ML Engineer",
  tagline: "Computer Vision · LLM & GenAI Systems · MLOps",
  summary:
    "AI/ML Engineer at GSK GCC building deep learning image segmentation models, statistical drift detection systems, and production FastAPI inference services for pharmaceutical imaging. Delivered Rota & Rubella segmentation models at a 0.97 Dice score, a 5-method drift detection pipeline at 90% ensemble accuracy, and 3 Python wheel packages deployed on Azure ML and Databricks.",
  location: "Bengaluru, India",
  email: "sunithakadakal@gmail.com",
  phone: "+91 8296190537",
  linkedin: "linkedin.com/in/sunitha-kadakal-84aa96297",
  linkedinUrl: "https://linkedin.com/in/sunitha-kadakal-84aa96297",
  github: "github.com/Sunita123641",
  githubUrl: "https://github.com/Sunita123641",
};

// Top stat row — quick-glance career + achievement numbers (full-width band under the hero)
export const statsTop = [
  { value: "2+", label: "Years AI/ML" },
  { value: "4", label: "Model Pipelines" },
  { value: "3", label: "Wheel Packages" },
  { value: "15+", label: "Tech Stack" },
  { value: "0.97", label: "Dice Score" },
  { value: "90%", label: "Ensemble Accuracy" },
  { value: "400+", label: "Image-Mask Pairs" },
  { value: "5", label: "Drift Methods" },
];

// Scrolling achievement highlights — used in the animated marquee under the hero stats
export const achievementTicker = [
  "🏆 0.97 Dice score on Rota & Rubella segmentation",
  "⚡ 90% ensemble accuracy on drift detection",
  "🚀 3 Python wheel packages shipped to Azure ML & Databricks",
  "☁️ AKS-based parallel batch inference across 4 model sets",
  "🧪 400+ image-mask pairs labelled & QA'd for training",
  "🤖 LLM-powered portfolio assistant built end-to-end",
];

// Second stat row — headline results, shown as bold callouts (like the reference portfolio's metrics grid)
export const stats = [
  { value: 0.97, label: "Dice score", suffix: "", format: "decimal" as const, note: "Rota & Rubella segmentation" },
  { value: 90, label: "Ensemble accuracy", suffix: "%", format: "int" as const, note: "5-method drift detection" },
  { value: 3, label: "Wheel packages", suffix: "", format: "int" as const, note: "Shipped to Azure ML & Databricks" },
  { value: 400, label: "Image-mask pairs", suffix: "+", format: "int" as const, note: "Labelled & QA'd for training" },
];

export const experience = [
  {
    company: "GlaxoSmithKline (GSK)",
    role: "AI & ML Engineer, Vision CoE",
    period: "Aug 2024 — Present",
    location: "Bengaluru, India",
    points: [
      "Designed and trained Rota and Rubella binary image segmentation models using PyTorch Lightning with UNet++ and FPN (ResNet-50 encoder), reaching a Dice score of 0.97 on pharmaceutical microscopy datasets.",
      "Built a 512×512 tile-based inference pipeline with morphological post-processing (MORPH_OPEN, dilation) and contour detection for cell confluence measurement and mitosis bounding-box detection.",
      "Developed a 5-method statistical drift detection system — Euclidean, Cosine, Mahalanobis, Isolation Forest, One-Class SVM — using ViT (vit_large) embeddings with PCA-based dimensionality reduction, reaching 90% ensemble accuracy.",
      "Built and deployed FastAPI REST endpoints for Rota, Rubella, and Drift Detection inference; integrated Azure Blob Storage and Azure Key Vault for secure model management on Databricks.",
      "Led AKS integration and containerized deployment across Rota, Rubella, ElliptaCV Drift Detection, and CFU model sets, enabling parallel batch processing and cutting inference turnaround time.",
      "Packaged all models into 3 Python wheel distributions with standardised APIs for single prediction, batch inference, validation, and performance statistics — deployed on Azure ML and Databricks.",
      "Built a reusable ImagePreprocessor module with standard, min-max, and mean-std normalisation, dynamic resizing, and BGR-to-RGB conversion for consistent preprocessing across pipelines.",
      "Owned the end-to-end pipeline — data preprocessing, training, evaluation, packaging, and deployment — ensuring consistent performance across all model sets.",
    ],
  },
  {
    company: "GlaxoSmithKline (GSK)",
    role: "Apprenticeship Trainee, AI & ML Engineering",
    period: "Oct 2024 — Apr 2025",
    location: "Bengaluru, India",
    points: [
      "Completed a structured apprenticeship in the Vision CoE, working on pharmaceutical imaging projects involving cell culture analysis and image segmentation.",
      "Built practical skills in Python, OpenCV, PyTorch, and TensorFlow contributing to image segmentation and object detection pipelines.",
      "Performed image labelling, data annotation, and quality auditing to prepare 400+ image-mask pair datasets for model training.",
      "Assisted in model evaluation — Dice score, IoU, precision, recall, F1 — to measure and compare segmentation performance.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Computer Vision",
    tag: "CV",
    items: ["OpenCV", "Image Segmentation", "Object Detection (YOLO)", "Vision Transformers (ViT)", "Multimodal AI", "Edge AI"],
  },
  {
    title: "Deep Learning",
    tag: "DL",
    items: ["PyTorch", "PyTorch Lightning", "TensorFlow", "Keras", "UNet++", "ResNet-50", "DiceLoss", "IoU Metrics", "Transfer Learning"],
  },
  {
    title: "Generative AI",
    tag: "GEN",
    items: ["LLMs", "RAG", "Prompt Engineering", "Agentic AI"],
  },
  {
    title: "Deployment & MLOps",
    tag: "OPS",
    items: ["FastAPI", "Pydantic", "Docker", "Kubernetes (AKS)", "CI/CD", "MLflow", "Binary Segmentation"],
  },
  {
    title: "Cloud & Platforms",
    tag: "CLD",
    items: ["Azure ML", "Azure Kubernetes Service", "Azure Blob Storage", "Azure Key Vault", "Databricks", "Azure Identity"],
  },
  {
    title: "Full-Stack",
    tag: "WEB",
    items: ["React.js", "Next.js", "Redux", "Tailwind CSS", "Node.js", "REST APIs"],
  },
  {
    title: "Languages & Libraries",
    tag: "LIB",
    items: ["Python", "SQL", "HTML5", "CSS3", "NumPy", "Pandas", "scikit-learn", "Matplotlib", "Pillow", "SciPy", "timm"],
  },
];

export const tools = [
  "Jupyter Notebook", "Databricks", "Git & GitHub", "Docker", "Kubernetes (AKS)", "MLflow",
  "Azure ML", "Azure Blob Storage", "GitHub Actions", "Hugging Face", "Streamlit", "Postman", "Linux",
];

export const projects = [
  {
    id: "rota-rubella",
    title: "Rota & Rubella Segmentation",
    subtitle: "Pharmaceutical AI Pipeline — GSK GCC",
    category: "AI/ML" as const,
    period: "2024 – 2025",
    metric: "0.97",
    metricLabel: "Dice score",
    cover: { from: "#4fd8e0", to: "#8b7cf6", icon: "scan" as const },
    image: "/projects/i1.jpg",
    description:
      "Binary image segmentation pipelines built with PyTorch Lightning, UNet++ and FPN, using transfer learning, augmentation and hyperparameter tuning — packaged into Python wheels and deployed on Azure ML and Databricks.",
    points: [
      "Tile-based inference with morphological post-processing for cell confluence measurement and mitosis detection with bounding boxes.",
      "Deployed on Azure Kubernetes Service (AKS) with containerized parallel processing to scale inference across large image batches.",
    ],
    details: [
      "Trained UNet++ and FPN (ResNet-50 encoder) segmentation heads in PyTorch Lightning with mixed-precision training, cutting epoch time significantly on large microscopy tiles.",
      "Built a custom augmentation stack (elastic deformation, brightness/contrast jitter, random tiling) to generalise across staining variance in pharmaceutical microscopy slides.",
      "Designed a 512×512 tile-based inference pipeline with overlap-stitching to avoid seam artefacts at tile boundaries.",
      "Applied morphological post-processing (MORPH_OPEN, dilation) and contour detection for cell confluence measurement and mitosis bounding-box extraction.",
      "Packaged the full pipeline as a Python wheel with a standardised predict / batch-predict / validate API, deployed on Azure ML and Databricks with AKS-based parallel batch inference.",
    ],
    stack: ["PyTorch Lightning", "UNet++", "FPN", "ResNet-50", "AKS", "Azure ML"],
  },
  {
    id: "drift-detection",
    title: "Drift Detection System",
    subtitle: "AI Model Monitoring Tool — GSK GCC",
    category: "AI/ML" as const,
    period: "2024 – 2025",
    metric: "90%",
    metricLabel: "Ensemble accuracy",
    cover: { from: "#8b7cf6", to: "#4fd8e0", icon: "activity" as const },
    image: "/projects/i2.jpg",
    description:
      "A 5-method statistical drift detection tool using ViT embeddings, PCA compression, AUROC threshold tuning, and an ensemble of Isolation Forest and One-Class SVM, deployed via FastAPI on Azure.",
    points: [
      "Extended the framework to ElliptaCV and CFU model sets, with AKS-based parallel batch processing for faster monitoring across pipelines.",
    ],
    details: [
      "Combined five statistical drift-detection methods — Euclidean distance, Cosine similarity, Mahalanobis distance, Isolation Forest, and One-Class SVM — into a single ensemble decision layer.",
      "Extracted embeddings using a large Vision Transformer (vit_large) and compressed them with PCA to keep comparisons fast without losing discriminative signal.",
      "Tuned per-method thresholds against AUROC curves on held-out drift/no-drift image sets, then combined method votes into a 90%-accurate ensemble score.",
      "Exposed the system as FastAPI REST endpoints, deployed on Azure with Blob Storage for reference embeddings and Key Vault for secrets.",
      "Extended the same framework to monitor the ElliptaCV and CFU model sets, running as parallel AKS batch jobs so drift checks don't block production inference.",
    ],
    stack: ["ViT", "PCA", "Isolation Forest", "One-Class SVM", "FastAPI", "Azure"],
  },
  {
    id: "cfu-colony",
    title: "CFU Colony Detection & Classification",
    subtitle: "GSK GCC",
    category: "AI/ML" as const,
    period: "2025 – 2026",
    metric: "AKS",
    metricLabel: "Parallel batch inference",
    cover: { from: "#f0b45e", to: "#4fd8e0", icon: "grid" as const },
    image: "/projects/i3.jpg",
    description:
      "A Detectron2-based colony detection and Keras-based classification pipeline with mask-polygon annotation and category-based visualisation, packaged as a Python wheel and served via FastAPI.",
    points: [
      "Deployed on AKS with parallel batch processing for multi-frame TIFF inputs, including frame-level GPU memory management for stable large-batch inference.",
    ],
    details: [
      "Built a two-stage pipeline: Detectron2 (Mask R-CNN) for colony instance detection, followed by a Keras classifier that categorises each detected colony.",
      "Generated mask-polygon annotations per colony and rendered category-coded overlays for reviewer QA.",
      "Handled multi-frame TIFF microscopy inputs with frame-level GPU memory management to keep large batches from spilling out of VRAM.",
      "Packaged the pipeline as a Python wheel with single-prediction, batch-inference, and validation entry points, served through FastAPI.",
      "Deployed on AKS with parallel batch processing, cutting turnaround time for large colony-count experiments.",
    ],
    stack: ["Detectron2", "Keras", "FastAPI", "AKS"],
  },
  {
    id: "ai-portfolio-assistant",
    title: "AI Portfolio Assistant",
    subtitle: "Personal Site · LLM Chatbot — Full Stack",
    category: "Full Stack" as const,
    period: "2026",
    metric: "LLM",
    metricLabel: "Conversational assistant",
    cover: { from: "#f0b45e", to: "#8b7cf6", icon: "grid" as const },
    image: "/projects/i4.jpg",
    description:
      "A production LLM-powered chat assistant embedded in this portfolio — lets recruiters ask natural-language questions about my experience, skills, and projects and get grounded, real-time answers.",
    points: [
      "React/Next.js front end with a floating chat widget, quick-reply prompts, and an animated \"ask anything\" nudge.",
      "Node/FastAPI-style backend route that grounds LLM responses in structured resume & project data to avoid hallucination.",
    ],
    details: [
      "Designed the conversational UX end-to-end: a floating action button, typing indicators, quick-prompt chips (Skills / Experience / Projects / Contact), and a persistent hint bubble to drive first-time engagement.",
      "Built the backend as a lightweight API route that constructs a grounded prompt from structured profile/project/skills data, then calls an LLM to generate natural-language answers about my background.",
      "Applied prompt-engineering techniques (system instructions, few-shot examples, guardrails) to keep answers accurate, concise, and on-topic.",
      "Used the same Computer Vision / GenAI skill set from my day-to-day GSK work — RAG-style grounding, Python/Node API design, and production deployment discipline — applied to a full-stack product.",
      "Deployed as part of the Next.js app on Vercel, with the chat API isolated behind its own route for easy swapping between LLM providers.",
    ],
    stack: ["Next.js", "React", "Node API Routes", "LLMs", "Prompt Engineering", "RAG", "TypeScript"],
  },
  {
    id: "yolov2",
    title: "Object Detection using YOLOv2",
    subtitle: "Academic Project",
    category: "AI/ML" as const,
    period: "",
    metric: "mAP",
    metricLabel: "Evaluation metric",
    cover: { from: "#4fd8e0", to: "#f0b45e", icon: "target" as const },
    image: "/projects/i5.jpg",
    description:
      "A real-time detection pipeline built with YOLOv2, using anchor box optimisation and non-maximum suppression (NMS), evaluated with mean Average Precision (mAP).",
    points: [],
    details: [
      "Implemented the YOLOv2 architecture end-to-end, including the Darknet-19 backbone and passthrough layer for fine-grained feature reuse.",
      "Tuned anchor box dimensions with k-means clustering on the training set's ground-truth boxes to better fit object scale/aspect distributions.",
      "Applied non-maximum suppression (NMS) to remove duplicate overlapping detections at inference time.",
      "Evaluated the model with mean Average Precision (mAP) across IoU thresholds to benchmark detection quality.",
    ],
    stack: ["YOLOv2", "NMS", "Anchor Boxes"],
  },
  {
    id: "drowsiness",
    title: "Driver Drowsiness Detection",
    subtitle: "Academic Project",
    category: "AI/ML" as const,
    period: "",
    metric: "EAR",
    metricLabel: "Eye Aspect Ratio",
    cover: { from: "#8b7cf6", to: "#f0b45e", icon: "eye" as const },
    image: "/projects/i6.jpg",
    description:
      "A real-time safety system using OpenCV and facial landmark detection to compute Eye Aspect Ratio (EAR) from live video and trigger drowsiness alerts.",
    points: [],
    details: [
      "Used dlib/OpenCV facial landmark detection to locate eye contours in each live video frame.",
      "Computed the Eye Aspect Ratio (EAR) per frame and tracked it over a rolling window to distinguish a normal blink from sustained eye closure.",
      "Triggered an audio-visual drowsiness alert once EAR stayed below a calibrated threshold for a set number of consecutive frames.",
      "Optimised the loop to run in real time on a standard webcam feed with no dedicated GPU required.",
    ],
    stack: ["OpenCV", "Facial Landmarks", "Real-time CV"],
  },
];

export const education = [
  {
    degree: "B.E. Computer Science & Engineering",
    school: "AGMR College of Engineering & Technology, Hubli, Karnataka",
    period: "Feb 2020 — Jul 2024",
    detail: "CGPA: 8.3 / 10.0",
  },
  {
    degree: "Pre-University (PUC) — Science",
    school: "PC Jabin College of Science, Karnataka",
    period: "Jun 2018 — May 2020",
    detail: "Aggregate: 85%",
  },
  {
    degree: "Secondary School (SSLC)",
    school: "Seventhday Adventist School, Hubli, Karnataka",
    period: "2017 — 2018",
    detail: "Aggregate: 84%",
  },
];

export const certifications = [
  { title: "AI Internship", org: "Agile Itech", date: "Dec 2023" },
  { title: "Java Full Stack Development", org: "Excellr Academy", date: "Jan 2024" },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];
