export interface SkillGroup {
  id: string;
  title: string;
  icon: string;
  description: string;
  skills: {
    name: string;
    focus: string;
  }[];
}

export interface AboutData {
  statementHeadline: string[];
  bio: string[];
  education: {
    degree: string;
    institution: string;
    period: string;
    details: string;
  }[];
  currentFocus: string[];
  technicalInterests: string[];
  skillGroups: SkillGroup[];
}

export const aboutData: AboutData = {
  statementHeadline: ['SOLVING', 'ENGINEERING', 'WITH AI.'],
  bio: [
    'AI Engineer at Airbus working on artificial intelligence for flight control laws and engineering knowledge integration.',
    'Electronics and Communication Engineering undergraduate at SRM Institute of Science and Technology with a 9.21 CGPA, combining strong academic rigor with hands-on systems development across full-stack software, machine learning pipelines, and embedded TinyML.'
  ],
  education: [
    {
      degree: 'Bachelor of Technology in Electronics and Communication Engineering',
      institution: 'SRM Institute of Science and Technology (Ramapuram), Tamil Nadu, India',
      period: '2023 – 2027',
      details: 'Current CGPA: 9.21 / 10. Focus on Embedded Systems, Signal Processing, Machine Learning, and Communications Engineering.'
    }
  ],
  currentFocus: [
    'AI for Flight Control Laws & engineering knowledge platforms at Airbus.',
    'Adaptive post-quantum cryptography on edge microcontrollers (ESP32-S3).',
    'Genomics-scale foundation model quantization (NF4, bitsandbytes on Hugging Face).',
    'Developer tooling for local LLMs (checkyollama) & open TinyML benchmarks on Kaggle.'
  ],
  technicalInterests: [
    'Embedded TinyML & Edge Inference Optimizations',
    'Post-Quantum Lattice-Based Cryptography',
    'Low-Latency Distribution Grid State Estimation (DLPF)',
    'Language Server Protocols & AI Developer Tooling',
    'Design Systems & Accessible Component Architectures'
  ],
  skillGroups: [
    {
      id: 'ai-ml',
      title: 'AI / ML',
      icon: 'neurology',
      description: 'Model optimization, quantizations, inference engines, and deep learning pipelines.',
      skills: [
        { name: 'PyTorch', focus: 'Tensor compute, training loops & neural architectures' },
        { name: 'Hugging Face & Transformers', focus: 'Model hosting, pipeline execution & parameter fine-tuning' },
        { name: 'BitsAndBytes & NF4', focus: 'NormalFloat-4 4-bit quantizations & memory compression' },
        { name: 'TensorFlow Lite Micro', focus: 'Int8 quantized edge models on resource-limited MCUs' },
        { name: 'LangChain & LangGraph', focus: 'Multi-step stateful LLM agent architectures' },
        { name: 'vLLM & Ollama', focus: 'PagedAttention serving & offline local inference' }
      ]
    },
    {
      id: 'systems',
      title: 'Systems & Architecture',
      icon: 'memory',
      description: 'Low-level runtime performance, system design, and security primitives.',
      skills: [
        { name: 'Post-Quantum Crypto', focus: 'NIST PQC standards (Kyber, Dilithium) on physical hardware' },
        { name: 'Linux & POSIX', focus: 'Process management, memory profiling, and daemon execution' },
        { name: 'Time-Series Pipelines', focus: 'High-throughput ingestion with InfluxDB and Grafana' },
        { name: 'Network Telemetry', focus: 'Zeek connection logging & behavioral anomaly scoring' }
      ]
    },
    {
      id: 'software',
      title: 'Software & Web',
      icon: 'code',
      description: 'End-to-end full-stack architectures, API designs, and design systems.',
      skills: [
        { name: 'TypeScript & JavaScript', focus: 'Strictly typed applications, runtime safety, and tooling' },
        { name: 'React & React Router', focus: 'Design-system compliant, accessible component engineering' },
        { name: 'Next.js App Router', focus: 'Server components, streaming responses & stateless JWT auth' },
        { name: 'Node.js & Express', focus: 'High-performance RESTful microservices and streaming endpoints' },
        { name: 'Prisma & SQLite / MongoDB', focus: 'Relational & document data models with minimal operational footprint' }
      ]
    },
    {
      id: 'embedded',
      title: 'Embedded & Edge',
      icon: 'developer_board',
      description: 'Hardware firmware, sensor interfacing, and microcontrollers.',
      skills: [
        { name: 'ESP32-S3 & ESP8266', focus: 'Dual-core Xtensa & Tensilica firmware in C/C++' },
        { name: 'FreeRTOS', focus: 'Multi-task scheduling, queues, and power-saving modes' },
        { name: 'Hardware Acceleration', focus: 'DMA, cryptographic peripherals (AES/SHA), and ADC sampling' },
        { name: 'Biosignal Sensors', focus: 'Optical PPG acquisition, baseline wander filtering, and I2C/SPI' }
      ]
    },
    {
      id: 'research',
      title: 'Research & Applied Math',
      icon: 'science',
      description: 'Mathematical formulations, simulation environments, and algorithmic optimization.',
      skills: [
        { name: 'DLPF Power Flow', focus: 'Linearized power flow matrix solvers replacing Newton-Raphson' },
        { name: 'pandapower & SciPy', focus: 'Grid topology modeling and synthetic scenario generation' },
        { name: 'Ensemble Learning', focus: 'Multi-tier Random Forests for fault classification & localization' },
        { name: 'Statistical Testing', focus: 'Cosine similarity geometry & embedding preservation metrics' }
      ]
    }
  ]
};
