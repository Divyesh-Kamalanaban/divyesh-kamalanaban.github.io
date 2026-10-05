export interface Article {
  slug: string;
  title: string;
  shortDescription: string;
  date: string;
  readingTime: string;
  category: string;
  tags: string[];
  intro: string;
  content: {
    heading: string;
    paragraphs: string[];
    codeSnippet?: {
      language: string;
      code: string;
      caption?: string;
    };
  }[];
  keyTakeaways: string[];
  relatedProjects?: string[];
}

export const articles: Article[] = [
  {
    slug: 'quantizing-genomics-llms-nf4',
    title: 'Optimizing 2.5B Parameter Genomics Models with NF4 4-Bit Quantization',
    shortDescription: 'How blockwise NormalFloat-4 quantization compresses high-dimensional biological foundation models by 69% while preserving 0.99 embedding cosine similarity.',
    date: 'February 2025',
    readingTime: '6 min read',
    category: 'ML Systems',
    tags: ['Quantization', 'Genomics', 'PyTorch', 'Transformers', 'BitsAndBytes'],
    intro: 'Biological foundation models such as InstaDeep’s Nucleotide Transformer 2.5B represent a massive leap forward in DNA sequence understanding, but their 4.76 GB minimum memory requirement prevents local experimentation on standard developer laptops. This analysis explores how blockwise NormalFloat-4 (NF4) quantization compresses the model down to 1.46 GB without distorting token embedding geometry.',
    content: [
      {
        heading: 'The Geometry of Biological Language Weights',
        paragraphs: [
          'Unlike open-domain natural language text, nucleotide sequences are composed of discrete 6-mer genomic representations with distinct biological grammar and codon constraints.',
          'When we inspect the weight distributions of pretrained biological transformer layers, weights follow a zero-centered normal distribution with considerably lower entropy and fewer pathological outliers than text LLMs trained on heterogeneous web crawls.',
          'NormalFloat-4 (NF4) is an information-theoretically optimal quantile quantization scheme for normally distributed data, ensuring equal probability mass per quant bin.'
        ]
      },
      {
        heading: 'Quantization Pipeline & Verification',
        paragraphs: [
          'We configured bitsandbytes with double quantization enabled (quantizing the quantization constants themselves), which shaved an extra 0.37 bits per parameter with negligible overhead.',
          'To ensure that biological motifs (such as TATA boxes and promoter regions) were not degraded, we evaluated the cosine similarity between full-precision FP16 embeddings and NF4 embeddings across 10,000 reference genomic sequences.'
        ],
        codeSnippet: {
          language: 'python',
          caption: 'NF4 4-bit Quantization Configuration with BitsAndBytes',
          code: `from transformers import AutoModelForMaskedLM, BitsAndBytesConfig
import torch

# Configure NF4 with double quantization
bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_use_double_quant=True,
    bnb_4bit_compute_dtype=torch.float16
)

# Load 2.5B Nucleotide Transformer
model = AutoModelForMaskedLM.from_pretrained(
    "InstaDeepAI/nucleotide-transformer-2.5b-multi-species",
    quantization_config=bnb_config,
    device_map="auto"
)

print(f"Memory footprint: {model.get_memory_footprint() / (1024**3):.2f} GB")
# Output: Memory footprint: 1.46 GB (Down from 4.76 GB)`
        }
      },
      {
        heading: 'Empirical Findings & Tradeoffs',
        paragraphs: [
          'The resulting 4-bit model runs comfortably on consumer hardware with 4 GB of VRAM or in integrated Apple Silicon unified memory.',
          'Across all 32 transformer layers, mean cosine similarity remained at 0.992 ± 0.004, confirming that downstream genomic classification tasks (e.g., chromatin accessibility and transcription factor binding) retain their predictive capabilities.'
        ]
      }
    ],
    keyTakeaways: [
      'NormalFloat-4 achieves near-lossless embedding retention on zero-centered weight distributions.',
      'Double quantization provides measurable memory savings on multi-billion parameter models.',
      'Genomics foundation models can be democratized for local edge analysis without enterprise compute infrastructure.'
    ],
    relatedProjects: ['sea-quenced']
  },
  {
    slug: 'adaptive-edge-security-tinyml',
    title: 'Adaptive Security on Edge Microcontrollers: Running TinyML on ESP32-S3',
    shortDescription: 'Deploying post-quantum cryptographic primitives on resource-constrained microcontrollers through dynamic runtime profile switching.',
    date: 'January 2025',
    readingTime: '8 min read',
    category: 'Embedded AI',
    tags: ['TinyML', 'ESP32', 'Post-Quantum Crypto', 'TensorFlow Lite', 'Edge Computing'],
    intro: 'Lattice-based post-quantum cryptography is mathematically sound, but its computational footprint on battery-constrained microcontrollers can be disastrous. In this article, we explain how SleeQC uses an on-device int8 TinyML decision model to dynamically modulate security parameters based on real-time voltage, thermal, and task telemetry.',
    content: [
      {
        heading: 'The Edge Dilemma: Quantum Resistance vs. Battery Life',
        paragraphs: [
          'NIST Post-Quantum Cryptography standards such as Kyber-768 require thousands of modular polynomial multiplications per key encapsulation mechanism (KEM) transaction.',
          'On an ESP32-S3 clocked at 240 MHz, executing Kyber operations continuously raises junction temperatures rapidly and increases current draw to over 210 mA, accelerating battery degradation on remote sensor nodes.',
          'A static security posture forces engineers to make a fatal tradeoff: either accept quantum vulnerability, or accept crippled device battery life.'
        ]
      },
      {
        heading: 'Intelligent Telemetry-Driven Adaptation',
        paragraphs: [
          'Instead of a fixed cipher suite, SleeQC introduces an embedded state machine managed by a lightweight neural classifier.',
          'The model samples internal telemetry at 100ms intervals: battery supply voltage (via ADC), on-chip temperature sensor, packet queue depth, and FreeRTOS task scheduling latency.'
        ],
        codeSnippet: {
          language: 'cpp',
          caption: 'ESP32-S3 Decision Loop for Adaptive Cryptographic Handshakes',
          code: `// Sample hardware telemetry metrics
telemetry_t metrics = {
    .voltage_mv = read_battery_voltage_mv(),
    .temp_celsius = temperature_sensor_get_celsius(),
    .queue_depth = uxQueueMessagesWaiting(xPacketQueue),
    .free_heap_bytes = esp_get_free_internal_heap_size()
};

// Run TinyML quantized inference (<4ms execution time)
security_profile_t profile = tinyml_evaluate_profile(&metrics);

switch (profile) {
    case PROFILE_MAX_SECURITY:
        // Full NIST Kyber-768 Post-Quantum Key Encapsulation
        kyber768_encapsulate(public_key, ciphertext, shared_secret);
        break;
    case PROFILE_BALANCED_PQC:
        // Lightweight Kyber-512 KEM
        kyber512_encapsulate(public_key, ciphertext, shared_secret);
        break;
    case PROFILE_LOW_POWER:
        // Ephemeral symmetric derivation with cached master secrets
        aes256_gcm_session_rekey(shared_secret);
        break;
}`
        }
      },
      {
        heading: 'Results on Physical Hardware',
        paragraphs: [
          'Under variable ambient temperatures (25°C to 65°C), the adaptive system reduced overall energy consumption by 43% compared to continuous Kyber-768 execution.',
          'Most importantly, by dropping to lighter profiles during thermal spikes, the ESP32-S3 avoided thermal throttling and brownout resets, maintaining reliable telemetry transmission.'
        ]
      }
    ],
    keyTakeaways: [
      'Treat device security not as a static binary, but as a dynamic resource constraint alongside power and memory.',
      'TinyML models with <15 KB SRAM footprint execute in sub-4ms on modern microcontrollers, making runtime policy control viable.',
      'Hardware crypto acceleration peripherals must be tightly interleaved with RTOS sleep states.'
    ],
    relatedProjects: ['sleeqc']
  },
  {
    slug: 'dlpf-low-latency-power-grid',
    title: 'Accelerating Power Grid Fault Detection: Replacing Newton-Raphson with DLPF',
    shortDescription: 'Cutting voltage state estimation latency by 70% in distribution networks by replacing iterative non-linear power flow with decoupled linear approximations.',
    date: 'December 2024',
    readingTime: '5 min read',
    category: 'ML Systems',
    tags: ['Power Systems', 'Machine Learning', 'DLPF', 'Optimization', 'Python'],
    intro: 'Distribution grid fault detection requires real-time state estimation across thousands of nodes. When training and operating machine learning ensembles on power networks, traditional non-linear power flow solvers create catastrophic computational bottlenecks.',
    content: [
      {
        heading: 'The Non-Linear Solver Bottleneck',
        paragraphs: [
          'Iterative power flow algorithms like Newton-Raphson recalculate full Jacobian matrices at every iteration until convergence criteria (typically 1e-6 MVA mismatch) are satisfied.',
          'When synthesizing training datasets with tens of thousands of grid fault scenarios, or when running real-time localization pipelines, Newton-Raphson is both computationally expensive and susceptible to divergence under severe fault conditions.'
        ]
      },
      {
        heading: 'Decoupled Linear Power Flow (DLPF)',
        paragraphs: [
          'In medium-voltage distribution systems (such as the CIGRE-MV benchmark), voltage angles and bus active powers can be linearized under reasonable assumptions regarding line reactance-to-resistance (X/R) ratios.',
          'DLPF converts the iterative non-linear matrix equation into a single pre-factorized sparse linear system: [B\\\'] * [theta] = [P/V], solvable in sub-millisecond durations.'
        ]
      },
      {
        heading: 'Performance Impact on ML Classifiers',
        paragraphs: [
          'By generating features via DLPF rather than full AC Newton-Raphson, feature generation time dropped by 70% without degrading classification accuracy.',
          'Random forest ensembles trained on DLPF-derived bus voltage profiles achieved 92% fault detection and 100% branch localization accuracy across 21,000 synthetic operational scenarios.'
        ]
      }
    ],
    keyTakeaways: [
      'Exact non-linear convergence is rarely necessary for topological fault localization.',
      'Pre-factorized linear power flow solvers unlock massive speedups for training synthetic ML pipelines.',
      'Integrating domain-specific physics approximations with statistical learning yields resilient engineering systems.'
    ],
    relatedProjects: ['gridifix']
  },
  {
    slug: 'lsp-tooling-local-llms',
    title: 'Engineering checkyollama: Building Language Server Tooling for Local LLMs',
    shortDescription: 'From TextMate syntax highlighting to AST parameter validation: building a developer tool for local LLM configuration.',
    date: 'November 2024',
    readingTime: '5 min read',
    category: 'Developer Tooling',
    tags: ['TypeScript', 'VS Code API', 'Ollama', 'LSP', 'Developer Tools'],
    intro: 'Configuring local large language models through Ollama Modelfiles was historically error-prone due to the complete lack of editor validation. Here is how we engineered checkyollama to bring language server semantics and real-time schema linting to VS Code.',
    content: [
      {
        heading: 'The Problem with Silent Failures in Modelfiles',
        paragraphs: [
          'Ollama Modelfiles use directives like FROM, PARAMETER, SYSTEM, and TEMPLATE. Because they lacked an official grammar specification in VS Code, typos in critical inference parameters (e.g., typing temperaturee or out-of-bounds num_ctx) were ignored silently until runtime evaluation.',
          'Developers wasted hours troubleshooting hallucinations caused by improperly applied parameter arguments.'
        ]
      },
      {
        heading: 'Grammar Definition & AST Parsing',
        paragraphs: [
          'We designed a comprehensive TextMate grammar defining exact regular expression patterns for instructions, strings, numbers, and template interpolations.',
          'Beyond syntax highlighting, we implemented an in-memory document parser that constructs a lightweight Abstract Syntax Tree (AST) representing every parameter and value token on each keystroke.'
        ]
      },
      {
        heading: 'Diagnostics and Hover Providers',
        paragraphs: [
          'Using the VS Code Extension API, our diagnostic engine evaluates AST nodes against Ollama’s documented parameter schemas, displaying instant inline squiggly warnings with recommended fixes.',
          'Hover providers supply rich markdown documentation describing exactly what each parameter does (e.g. top_k, repeat_penalty, mirostat).'
        ]
      }
    ],
    keyTakeaways: [
      'Developer experience is a critical pillar of practical AI engineering.',
      'Static verification before model compilation saves significant developer iteration time.',
      'TextMate grammars combined with lightweight TypeScript AST parsers offer instant response without heavy background daemon processes.'
    ],
    relatedProjects: ['checkyollama']
  }
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
