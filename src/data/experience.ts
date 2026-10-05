export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location?: string;
  description: string;
  accomplishments: string[];
  technologies: string[];
  link?: string;
}

export const experiences: ExperienceItem[] = [
  {
    id: 'airbus',
    organization: 'Airbus',
    role: 'Artificial Intelligence Intern — Flight Control Laws',
    period: '2025 – Present',
    location: 'Bangalore, India',
    description: 'Investigating neuro-symbolic and deep learning architectures for flight control law modeling and aerodynamic sensor telemetry verification.',
    accomplishments: [
      'Researched AI/ML formulations for modeling flight control law parameters under volatile atmospheric conditions.',
      'Developed data preprocessing workflows for multi-channel aircraft sensor telemetry, handling high-frequency noise and missing frames.',
      'Evaluated safety boundaries and explainability constraints for neural models integrated with mission-critical flight software systems.'
    ],
    technologies: ['Python', 'PyTorch', 'Flight Dynamics', 'Sensor Telemetry', 'Safety-Critical AI', 'NumPy'],
    link: 'https://www.airbus.com'
  },
  {
    id: 'nit-trichy',
    organization: 'National Institute of Technology (NIT) Trichy',
    role: 'Machine Learning Research Intern',
    period: 'May 2025 – Jul 2025',
    location: 'Tiruchirappalli, India',
    description: 'Designed and implemented a modular fault detection and localization engine for CIGRE-MV power distribution networks using machine learning and fast power flow approximations.',
    accomplishments: [
      'Architected a multi-tier random forest ensemble in Python, achieving 92% fault detection and 100% fault localization accuracy on CIGRE benchmark grids.',
      'Synthesized more than 21,000 labeled power grid scenarios with pandapower to strengthen the supervised learning dataset across diverse load distributions.',
      'Replaced the iterative Newton-Raphson non-linear solver with an optimized Decoupled Linear Power Flow (DLPF) implementation, reducing voltage computation latency by 70%.',
      'Engineered a complete evaluation harness benchmarking accuracy under high penetrations of intermittent renewable generation sources.'
    ],
    technologies: ['Python', 'pandapower', 'Scikit-Learn', 'DLPF Solvers', 'Power Systems', 'SciPy'],
    link: 'https://www.nitt.edu'
  },
  {
    id: 'circle-communications',
    organization: 'Circle Communications',
    role: 'Full Stack Developer Intern',
    period: 'May 2024 – Jun 2024',
    location: 'Remote',
    description: 'Engineered backend microservices and high-throughput invoice generation modules for internal operational prototypes.',
    accomplishments: [
      'Built a responsive React interface with Material Design components and Redux Toolkit state management.',
      'Engineered an asynchronous PDF generation module using PDFKit, producing structured documents in ~2ms with streaming HTTP delivery.',
      'Reduced p95 response time from 1.97s down to 19ms by resolving an unbounded database query and implementing cursor-based pagination.',
      'Implemented code-split routing with lazy loading, improving initial asset bundle loading efficiency.'
    ],
    technologies: ['React', 'Node.js', 'Express', 'PDFKit', 'Redux Toolkit', 'REST APIs', 'MongoDB'],
    link: 'https://circlecommunications.com'
  }
];
