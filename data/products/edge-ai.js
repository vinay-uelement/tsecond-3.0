export const edgeAiProducts = {
  "ai-drive": {
    category: "Edge AI",
    to: "/products/edge-ai?tab=ai-drive",
    image: "/products/ai-drive-front.webp",
    logoimage: "/products/white_logo/AI_Drive_Logo.png",
    isAi: true,
    isCube: false,
    datasheet: "/Tsecond_AI_Drive_datasheet.pdf",
    description: `AI Drive combines 160 TOPS of AI inferencing with 64TB of fault-tolerant NVMe storage, enabling high-throughput data capture, processing and analysis directly at the edge. Whether deployed in disconnected environments or integrated into enterprise workflows, it delivers unmatched performance without relying on cloud infrastructure.`,
    accordionData: [
      { title: "Storage Capacity", content: "64 TB, 160 TOPS" },
      { title: "Form Factor", content: "U.2" },
      { title: "Interface", content: "NVMe PCIe" },
      { title: "Dimensions (WxHxT)", content: '2.75 x 3.95 x 0.60"' },
      { title: "Encryption", content: "AES-256 (TCG Opal 2.0)" },
      { title: "Power", content: "25W" },
      { title: "Operating Temperature", content: "0°C to 60°C" },
      { title: "Non-Operating Temperature", content: "-40°C to 70°C" },
    ],
    sections: [
      {
        image: "/products/block-u.2-storage-1.webp",
        heading: "REVOLUTIONIZING THE U.2 FORM FACTOR",
        subDesc: `"A breakthrough in storage architecture—delivering 128TB of fault-tolerant, edge-ready performance in a standard U.2 form factor."`,
        texts: [
          {
            title: "Massive Capacity",
            content:
              "Up to 128TB per drive, scalable to petabyte-class storage.",
          },
          {
            title: "Unmatched Reliability",
            content: "Modular NVMe design with 8 independent controllers.",
          },
          {
            title: "Built for the Edge",
            content: "Rugged, fault-tolerant and field-repairable.",
          },
        ],
      },
      {
        image: "/products/subpage/block-u.2-device-ad.webp",
        heading: "Seamless Compatibility Across Edge and Core Systems",
        subDesc:
          '"From forward-operating bases to enterprise data centers, BRYCK Block integrates effortlessly wherever you need it."',
        paragraphs: [
          "In environments where latency is lethal and connectivity is a luxury; AI Drive device becomes the nerve center of intelligent operations. It doesn’t just store data - it understands it. With 160 TOPS of AI compute and 64TB of onboard NVMe storage, it transforms raw inputs into actionable insights in real time, without ever touching the cloud.",
          "Whether embedded in a drone, mounted on a vehicle, or deployed in a remote outpost, this platform thrives where others falter. It’s built to endure shock, heat, vibration and isolation delivering consistent performance in places where uptime isn’t optional, it’s mission critical.",
          "From ultra-portable BRYCK Mini modules to VPX systems hardened for aerospace and from edge serversdriving real-time analytics to data center deployments scaling AI workloads—this architecture adapts, scales and integrates without friction. It’s not just a product line; it’s a continuum of capability.",
        ],
        items: [
          {
            title: "BRYCK Mini",
            content:
              "Extends high-capacity storage to ultra-portable and embedded edge systems.",
          },
          {
            title: "VPX Systems",
            content: `Designed for rugged {{DEFENCE_TEXT}} and aerospace platforms.`,
          },
          {
            title: "Edge Servers",
            content:
              "Enables fault-tolerant, high-throughput storage for real-time analytics and AI workloads.",
          },
          {
            title: "Data Center Servers",
            content:
              "Scales hyperscale AI workloads while maintaining edge-grade reliability.",
          },
        ],
      },
    ],
    hero: {
      title: "COMPACT. INTELLIGENT. FAST.",
      desc: "AI Drive’s U.2 form factor brings AI and storage together for seamless edge operations",
      desc2:
        "Unleash real-time intelligence with edge-grade AI & massive onboard storage all in a compact, U.2 form factor",
      desc3:
        "AI Drive combines 160 TOPS of AI inferencing with 64TB of fault-tolerant NVMe storage, enabling high-throughput data capture, processing and analysis directly at the edge. Whether deployed in disconnected environments or integrated into enterprise workflows, it delivers unmatched performance without relying on cloud infrastructure",
    },
    sectionTwo: [
      {
        title: "Precision at the Edge",
        desc: "In environments where latency is lethal and connectivity is a luxury; AI Drive device becomes the nerve center of intelligent operations. It doesn’t just store data - it understands it. With 160 TOPS of AI compute and 64TB of onboard NVMe storage, it transforms raw inputs into actionable insights in real time, without ever touching the cloud.",
      },
      {
        title: "Designed for the Unforgiving",
        desc: "In environments where latency is lethal and connectivity is a luxury; AI Drive device becomes the nerve center of intelligent operations. It doesn’t just store data - it understands it. With 160 TOPS of AI compute and 64TB of onboard NVMe storage, it transforms raw inputs into actionable insights in real time, without ever touching the cloud.",
      },
      {
        title: "Unified Architecture, Infinite Reach",
        desc: "In environments where latency is lethal and connectivity is a luxury; AI Drive device becomes the nerve center of intelligent operations. It doesn’t just store data - it understands it. With 160 TOPS of AI compute and 64TB of onboard NVMe storage, it transforms raw inputs into actionable insights in real time, without ever touching the cloud.",
      },
    ],
    keycapabilities: [
      {
        title: "AI at the Edge",
        desc: "160 TOPS of onboard compute for real-time analytics, object detection and autonomous decision-making",
      },
      {
        title: "Massive Local Storage in U.2 form factor",
        desc: "64TB of fault-tolerant NVMe, field-repairable and scalable to petabyte-class systems",
      },
      {
        title: "Plug-and-Play Integration",
        desc: " Seamless U.2 compatibility with enterprise-grade servers",
      },
      {
        title: " Rugged Reliability",
        desc: " Operates in disconnected, power-denied and communication-restricted environments",
      },
    ],
    deploymentReadyPlatforms: [
      {
        title: "BRYCK Mini",
        desc: "Extends high-capacity storage to ultra-portable and embedded edge systems",
      },
      {
        title: "VPX Systems",
        desc: `Designed for rugged {{DEFENCE_TEXT}} and aerospace platforms`,
      },
      {
        title: "Edge Servers",
        desc: "Enables fault-tolerant, high-throughput storage for real-time analytics and AI workloads",
      },
      {
        title: "Data Center Servers",
        desc: "Scales hyperscale AI workloads while maintaining edge-grade reliability",
      },
    ],
  },

  "bryck-ai-mini": {
    category: "Edge AI",
    to: "/products/edge-ai?tab=bryck-ai-mini",
    image: "/products/BRYCK-Mini1.webp",
    logoimage: "/products/white_logo/BRYCK Mini_Logo.png",
    isAi: true,
    isCube: false,
    datasheet: "/Tsecond_BRYCK-AI-Mini_datasheet.pdf",
    description:
      "BRYCK AI Mini is a compact, rugged edge-device that combines high-performance AI inferencing and high-speed data storage in one unit. It’s designed for environments where data is generated under tough conditions (disadvantaged edge, mobile, field deployments) and real-time processing is required “on the go.",
    accordionData: [
      {
        title: "AI Performance",
        content: "Up to 832 TOPS",
      },
      {
        title: "Storage",
        content: "Up to 128 TB",
      },
      {
        title: "FPS",
        content: "Up to 78,000",
      },
      {
        title: "Latency",
        content: "4.7 ms",
      },
      {
        title: "Precision",
        content: "INT 8",
      },
      {
        title: "AI Data Processing",
        content: "Up to 5 GB/s",
      },
      {
        title: "Energy Efficiency",
        content: "10.4 TOPS/W | 1128 FPS/W",
      },
      {
        title: "AI Frameworks",
        content:
          "TensorFlow, TensorFlow Lite, Keras, PyTorch, ONNX (ML formats supported)",
      },
      {
        title: "Dimensions (L x D x H)",
        content: '13.5" x 7.0" x 3.0"',
      },
      {
        title: "Power Consumption",
        content: "260 W (Max) | Operational on mobile battery bank",
      },
    ],
    sections: [
      {
        image: "/products/subpage/block-image.webp",
        heading: "BRYCK AI Mini — Compact AI + Storage for the Edge",
        subDesc: `"Rugged, portable and powerful: real-time AI inferencing with massive local storage in a small form factor."`,
        texts: [
          {
            title: "High-Performance AI",
            content: "Up to 832 TOPS for real-time edge inferencing.",
          },
          {
            title: "Massive Storage",
            content: "Up to 256TB of fault-tolerant, encrypted data storage.",
          },
          {
            title: "Rugged & Portable",
            content: "MIL-STD certified, designed for harsh environments.",
          },
          {
            title: "Seamless Connectivity",
            content:
              "Multiple high-speed Ethernet interfaces for flexible deployments.",
          },
        ],
      },
      {
        image: "/products/subpage/block-u.2-device-ad.webp",
        heading: "Revolutionizing Edge AI with BRYCK AI Mini",
        subDesc:
          '"Compact. Powerful. Secure. The ultimate platform for real-time edge inferencing and high-speed data storage."',
        paragraphs: [
          "Bryck AI Mini is a compact, rugged edge AI inferencing platform with an integrated compute and high-speed storage solution designed for advanced edge and data center applications. It provides exceptional AI performance, scalability and energy efficiency, making real-time on-site data processing possible without cloud or data center dependencies. Building on these strengths, Bryck AI Mini harnesses the latest AI accelerators and ARM cores, enabling lightning-fast inference times and superior performance per watt for edge workloads. The platform features up to 832 TOPS of AI performance, supports up to 128 TB high-speed NVMe SSD storage with throughput up to 20 GB/s and employs advanced data de-duplication to maximize storage efficiency. With a rugged small form factor and shock-resistant design, Bryck AI Mini is suitable for deployment in space, power and cooling-constrained environments, thriving even under extreme conditions ranging from 0°C to 85°C and at altitudes of up to 10,000 feet.",
        ],
        items: [
          {
            title: "",
            content:
              "Bryck AI Mini delivers exceptional edge AI inferencing with up to 832 TOPS performance and ultra-low latency under 4.7 ms, enabling real-time decision-making onsite.",
          },
          {
            title: "",
            content:
              "Integrated with up to 128 TB NVMe SSD storage providing high-speed throughput up to 20 GB/s and advanced data de-duplication that can expand effective capacity up to 8 times.",
          },
          {
            title: "",
            content:
              "Designed for rugged environments, it is shock-resistant, compact, lightweight at 10 lbs and operates efficiently within 0°C to 85°C with a maximum power consumption of 260W",
          },
          {
            title: "",
            content:
              "Offers enterprise-grade security with AES 256-bit hardware encryption, tamper resistance, automated encryption key management and a self-healing file system for reliable data protection.",
          },
        ],
      },
    ],
    hero: {
      title: "RUGGED. PORTABLE. INTELLIGENT.",
      desc: "Real-time AI inferencing and massive local storage — engineered for the world’s most demanding edge environments.",
      desc2:
        "Unleash real-time intelligence with edge-grade AI & massive onboard storage — all in a compact, low-SWaP form factor.",
      desc3:
        "In a world where data is born in motion on drones, vehicles and remote sensors, BRYCK AI Mini stands as a sentinel of real-time intelligence. It doesn’t wait for the cloud — it acts. With lightning-fast inferencing and vast local storage, it empowers frontline systems to think, decide and respond instantly. Whether you’re mapping terrain, monitoring threats, or guiding autonomous platforms, BRYCK AI Mini delivers the compute muscle and data resilience needed to operate without compromise.",
    },
    sectionTwo: [
      {
        title: "Intelligence Without Boundaries",
        desc: "The BRYCK AI Mini isn’t just a device — it’s a strategic enabler. In a world where data is generated faster than it can be moved and decisions must be made in milliseconds, this platform delivers the compute and storage power to act immediately, locally and securely. It’s the difference between waiting for insight and owning it.",
      },
      {
        title: "Engineered for the Edge",
        desc: "Every gram, watt and millisecond matters at the edge. That’s why BRYCK AI Mini is built with precision — a compact, shock-resistant form factor that fits into tight spaces and harsh conditions yet delivers enterprise-grade performance. Whether mounted on a vehicle, embedded in a drone, or deployed in a field kit, it brings AI and storage to places traditional systems can’t reach.",
      },
      {
        title: "Security You Can Trust",
        desc: `In disconnected environments, data security isn’t optional — it’s mission-critical. BRYCK AI Mini safeguards data with AES 256-bit hardware encryption, tamper detection and automated key management. Its self-healing file system ensures integrity even under duress, making it a trusted companion for {{DEFENCE_TEXT}}, aerospace and critical infrastructure deployments.`,
      },
    ],

    keycapabilities: [
      {
        title: "Ultra-High AI Performance",
        desc: "Up to 832 TOPS of onboard AI compute for real-time inferencing, enabling autonomous decision-making at the edge with latency under 4.7 ms.",
      },
      {
        title: "Massive Local Storage",
        desc: "Supports up to 256TB of fault-tolerant NVMe SSD with 20 GB/s throughput and advanced data de-duplication — scalable to petabyte-class systems.",
      },
      {
        title: "Ruggedized for Harsh Environments",
        desc: "MIL-STD certified, shock-resistant and thermally resilient from 0°C to 85°C, with altitude tolerance up to 10,000 feet.",
      },
      {
        title: "Enterprise-Grade Security",
        desc: "AES 256-bit hardware encryption, tamper resistance, automated key management and a self-healing file system for uncompromised data protection.",
      },
      {
        title: "Compact & Efficient",
        desc: "Lightweight at 10 lbs, low-SWaP design with max power consumption of 260W — ideal for space, power and cooling-constrained deployments.",
      },
      {
        title: "Seamless Connectivity",
        desc: "Multiple high-speed Ethernet interfaces and plug-and-play U.2 compatibility for flexible integration across edge and core systems.",
      },
    ],
    deploymentReadyPlatforms: [],
  },

  "bryck-ai-mini-gpu": {
    category: "Edge AI",
    to: "/products/edge-ai?tab=bryck-ai-mini-gpu",
    image: "/products/BRYCK-AI-Mini-GPU.webp",
    logoimage: "/products/white_logo/BRYCK AI Mini.GPU_Logo_Gradient.png",
    isAi: true,
    isCube: false,
    datasheet: "/Tsecond_BRYCK-Mini.GPU_datasheet.pdf",
    description:
      "The Bryck AI Mini does not use a traditional GPU like Nvidia GPUs. Instead, it integrates specialized AI processors within the same device along with the storage, enabling high-performance AI inferencing directly at the edge. These AI processors are highly power-efficient compared to conventional GPUs and are designed to work seamlessly with the data stored on the device, connected via a PCIe Gen 4 infrastructure.",
    accordionData: [
      {
        title: "AI Processing GPU",
        content: "Up to 24GB GDDR6",
      },
      {
        title: "Precision",
        content: "FP32/16, INT8/4",
      },
      {
        title: "Compute",
        content: "16 ARM v8.2 + A78 Hercules cores",
      },
      {
        title: "Data Storage",
        content: "Up to 256TB (8x deduplication)",
      },
      {
        title: "AI Data Processing",
        content: "Up to 5 GB/s data access throughput",
      },
      {
        title: "Data Security",
        content:
          "AES 256-bit encryption; Automated key management; Tamper-resistant hardware; Self-healing file system",
      },
      {
        title: "AI Frameworks",
        content: "CUDA, TensorFlow, PyTorch & ONNX",
      },
      {
        title: "Dimensions (L x D x H)",
        content: '13.5" x 7.0" x 3.0"',
      },
      {
        title: "Power Consumption",
        content: "Up to 400 W",
      },
    ],
    sections: [
      {
        image: "/products/subpage/block-image.webp",
        heading: "Powerhouse for Accelerated Edge AI Computing",
        subDesc: `"Integrated NVIDIA GPU with High-Speed Storage & Compute for Robust Edge AI Capabilities."`,
        texts: [
          {
            title: "Integrated NVIDIA GPU",
            content:
              "Provides powerful AI computing capabilities tailored for diverse edge environments.",
          },
          {
            title: "Compute Architecture",
            content:
              "Equipped with 16 ARM v8.2 + A78 Hercules cores for enhanced processing performance.",
          },
          {
            title: "Large Storage Capacity",
            content:
              "Supports up to 256 TB high-speed data storage, ensuring seamless data throughput.",
          },
        ],
      },
      {
        image: "/products/subpage/block-u.2-device-ad.webp",
        heading: "Edge AI Compute and Storage Redefined",
        subDesc:
          '"Delivering Powerful AI Inference with Integrated High-Speed Storage for Edge Environments."',
        paragraphs: [
          "The BRYCK AI Mini is an advanced, small form factor AI inferencing platform built for rugged edge and data center applications. It integrates powerful processors, storage and AI capabilities in a compact device designed to deliver exceptional AI performance with up to 832 TOPS and a frame rate of up to 78,000 FPS, achieving ultra-low latency of under 4.7 ms. The embedded 16 ARM v8.2+ A78 Hercules cores work alongside highly efficient AI accelerators to provide lightning-fast AI inferencing while maintaining energy efficiency at 10.4 TOPS per watt. Storage is a major strength of BRYCK AI Mini, with up to 128 TB high-speed NVMe SSD storage capacity capable of delivering data access throughput up to 20 GB/s. Advanced data de-duplication can expand effective storage capacity by up to 8 times, optimizing data management for big data workloads. The device includes a comprehensive software stack compatible with popular AI frameworks such as TensorFlow, Keras, PyTorch and ONNX, facilitating seamless integration of pretrained models and custom AI development.",
        ],
        items: [
          {
            title: "Integrated NVIDIA GPU",
            content:
              "Delivers high AI computing capabilities optimized for edge inferencing and processing.",
          },
          {
            title: "Compute Power",
            content:
              "Features 16 ARM v8.2 + A78 Hercules cores complementing GPU performance.",
          },
          {
            title: "Storage Capacity",
            content:
              "Supports up to 256 TB high-speed data storage, ensuring rapid data access.",
          },
        ],
      },
    ],
    hero: {
      title: "BRING AI TO YOUR DATA",
      desc: "Unlock Air-Gapped Inferencing with Unmatched SWaP Efficiency in Power-Constrained Edges.",
      desc2:
        "Deploy Intelligence at the Source: Hyperconverged AI + Storage for Air-Gapped, SWaP-Constrained Missions.",
      desc3:
        "BRYCK AI Mini.GPU is a next-gen edge AI platform that fuses GPU acceleration, ARM-based compute and petabyte-scale NVMe storage into a single, compact unit. Purpose-built for DDIL (Denied, Degraded, Intermittent, Limited) environments, it empowers real-time inferencing directly at the point of data generation—eliminating cloud latency and enabling autonomous operations in the field.",
    },

    sectionTwo: [
      {
        title: "Unmatched Edge AI Performance",
        desc: "BRYCK AI Mini.GPU brings AI inferencing directly to the source, eliminating reliance on cloud or data center infrastructure. Powered by cutting-edge GPUs and integrated ARM cores, it delivers exceptional performance-per-watt and ultra-low latency for mission-critical applications. Whether running object detection, LLMs, or predictive analytics, it captures, processes and moves massive datasets via high-throughput NVMe SSDs.",
      },
      {
        title: "Composable AI",
        desc: "BRYCK AI Mini.GPU features a modular, composable architecture that adapts to evolving mission needs. Compute, storage, or connectivity can scale effortlessly with no redesigns or downtime. Its plug-and-play design ensures seamless integration into existing edge deployments — ideal for tactical upgrades, mobile platforms and embedded systems.",
      },
      {
        title: "Comprehensive Software Stack",
        desc: "Fully compatible with leading AI frameworks including CUDA, TensorFlow, PyTorch and ONNX. BRYCK AI Mini.GPU comes preloaded with optimized models and algorithms tailored for edge performance. Developers can deploy FP32/16 and INT8/4 precision models instantly, accelerating time-to-insight across autonomous systems, surveillance and industrial automation.",
      },
    ],

    keycapabilities: [
      {
        title: "Integrated Hyperconvergence",
        desc: "GPU, ARM Hercules cores and NVMe SSD storage share a PCIe bus for superior throughput up to 5 GB/s, accelerating edge AI without network traversal.",
      },
      {
        title: "Air-Gapped Security and Resilience",
        desc: "Features self-healing file system for automatic error correction, AES 256-bit encryption with automated AWS KMS key management and tamper-resistant hardware to ensure data privacy in disconnected scenarios.",
      },
      {
        title: "Rugged Portability",
        desc: "Compact form factor weighs just 11 lbs and withstands shocks per MIL-STD-810G standards, ideal for on-the-move deployments.",
      },
      {
        title: "Scalable Efficiency",
        desc: "Up to 256TB capacity with 8x data deduplication, composable modular design for easy scaling and energy-efficient operation up to 400W, supporting protocols like NFS, SMB, S3 and integrations with TAK and Bigbear.AI ConductorOS.",
      },
      {
        title: "Advanced AI Software Stack",
        desc: "Includes SDKs for CUDA, TensorFlow, PyTorch and ONNX frameworks, with pre-trained models for FP32/16 and INT8/4 precision, enabling instant processing of edge data.",
      },
    ],
    deploymentReadyPlatforms: [],
  },

  "bryck-ai": {
    category: "Edge AI",
    to: "/products/edge-ai?tab=bryck-ai",
    isAI: true,
    image: "/products/BRYCK_isolated.webp",
    logoimage: "/products/white_logo/BRYCK AI_Logo_Gradient.png",
    isAi: true,
    isCube: false,
    datasheet: "/Tsecond_BRYCK-AI_datasheet.pdf",
    description:
      "BRYCK AI is an advanced edge computing platform developed by Tsecond designed to empower enterprises with large-scale data processing and AI inferencing capabilities directly at the edge. Traditionally, edge data is sent to the cloud for processing, which becomes impractical due to network limitations and enormous data volumes. The BRYCK AI platform addresses this by integrating both storage and AI processing into a single unit, enabling real-time decision-making without cloud dependencies.",
    accordionData: [
      {
        title: "AI Processing",
        content: "Up to 1,664 TOPS",
      },
      {
        title: "Data Storage",
        content: "Up to 512 TB",
      },
      {
        title: "AI Data Processing",
        content: "Up to 20 GB/s data access throughput",
      },
      {
        title: "AI Frameworks",
        content: "TensorFlow, TensorFlow Lite, Keras, PyTorch & ONNX",
      },
      {
        title: "Precision",
        content: "INT 8",
      },
      {
        title: "Latency",
        content: "Less than 4.7 ms",
      },
      {
        title: "Data Security",
        content:
          "AES 256-bit encryption; Automated key management; Tamper-resistant hardware; Self-healing file system",
      },
      {
        title: "Dimensions (L x D x H)",
        content: '10" x 5.4" x 5.0"',
      },
      {
        title: "Power Consumption",
        content: "Up to 800 W (AI + Data)",
      },
    ],
    sections: [
      {
        image: "/products/subpage/block-image.webp",
        heading: "Revolutionary Edge AI with Integrated Compute and Storage",
        subDesc: `"Unmatched AI Performance and Data Throughput in a Portable Form Factor."`,
        texts: [
          {
            title: "AI Performance",
            content:
              "Up to 832 TOPS with INT8 precision for real-time edge inferencing",
          },
          {
            title: "Storage Capacity",
            content:
              "Up to 128 TB NVMe SSD with 20 GB/s throughput and 8x effective storage via data de-duplication",
          },
          {
            title: "Compute Architecture",
            content:
              "16 ARM v8.2 + A78 Hercules cores powering advanced AI workloads.",
          },
          {
            title: "Energy Efficiency",
            content:
              "Operates at 10.4 TOPS/W for sustainable edge deployments.",
          },
        ],
      },
      {
        image: "/products/subpage/block-u.2-device-ad.webp",
        heading:
          "Leading the Future of Edge AI: High-Performance, Rugged and Efficient",
        subDesc:
          '"Secure, Scalable and Energy-Efficient Edge Solution for Diverse Applications."',
        paragraphs: [
          "BRYCK AI is a high-performance edge AI platform developed by Tsecond that seamlessly integrates advanced AI compute with ultra-fast NVMe storage in a rugged, compact form factor optimized for demanding edge and data center applications. It empowers businesses to perform large-scale real-time AI inferencing at the edge where data is generated, drastically reducing the need for cloud or data center dependencies to overcome latency, bandwidth and security concerns. The platform features up to 1,664 TOPS AI performance with lightning-fast inference times, supporting multiple workflows via frameworks such as TensorFlow, Keras, PyTorch and ONNX. BRYCK AI offers modular scalability with storage capacities ranging from 128 TB to 512 TB, delivering data throughput up to 20 GB/s and supporting up to 8x data storage efficiency through advanced de-duplication.",
        ],
        items: [
          {
            title: "Latency & Frame Rate",
            content:
              "Less than 4.7 ms latency and up to 78,000 FPS for responsive AI processing.",
          },
          {
            title: "Security",
            content:
              "AES 256-bit hardware encryption, tamper-proof design, automated key management.",
          },
          {
            title: "Connectivity",
            content:
              "Supports SFP28/QSFP28 (2x100Gbe or 8x25Gbe), RJ45 1Gbe IPMI and Micro USB management console.",
          },
        ],
      },
    ],
    hero: {
      title: "AI. Storage. Anywhere.",
      desc: "Unmatched Performance, Seamless Integration and Ironclad Security for the Toughest Environments.",
      desc2:
        "Scalable Intelligence, Rugged Performance and Secure Data Mobility Anywhere You Operate.",
      desc3: `BRYCK AI is engineered to deliver up to 1,664 TOPS of compute and up to 512 TB of high-speed NVMe storage in a compact, shock-resistant form factor. Designed for real-time inferencing in disconnected, power-constrained environments, it eliminates cloud reliance while maximizing energy efficiency and data security. Ideal for {{DEFENCE_TEXT}}, aerospace and industrial deployments, BRYCK AI transforms raw edge data into actionable intelligence—instantly and securely.`,
    },

    sectionTwo: [
      {
        title: "Innovation in Edge Computing",
        desc: "BRYCK AI redefines edge architecture by unifying AI compute and storage on a single PCIe bus—eliminating latency and network bottlenecks. This design accelerates decision-making in time-sensitive sectors and supports future-proof scalability with configurable TOPS and up to 512 TB capacity. With support for INT8 precision models and pre-trained SDKs, it turns raw data into real-time insight.",
      },
      {
        title: "Uncompromising Reliability and Durability",
        desc: "Built for extremes, BRYCK AI operates up to 85°C, withstands altitudes up to 30,000 feet and features a tamper-resistant, shock-hardened design. Its self-healing mechanisms ensure uninterrupted operations, while redundant power supplies and dynamic health monitoring make it a trusted solution for environments where failure is not an option.",
      },
      {
        title: "Sustainability and Efficiency",
        desc: "With energy efficiency, BRYCK AI minimizes power draw at full potential, making it ideal for power- and cooling-constrained deployments. Its compact form factor and RoHS3 compliance support eco-conscious scalability across edge ecosystems.",
      },
    ],
    keycapabilities: [
      {
        title: "Unified PCIe Architecture",
        desc: "AI compute and NVMe storage share a single PCIe bus, enabling 20 GB/s data access with ultra-low latency — far outperforming traditional split systems.",
      },
      {
        title: "Scalable TOPS & Storage",
        desc: "Field-configurable performance from 208 to 1,664 TOPS, with up to 512 TB raw capacity and 8x de-duplication via a proprietary self-healing file system.",
      },
      {
        title: "Advanced Security",
        desc: "AES 256-bit hardware encryption, automated AWS KMS key management and tamper-resistant hardware ensure air-gapped data protection.",
      },
      {
        title: "Protocol Versatility",
        desc: "Supports NFS, SMB, SRT and direct I/O for seamless integration across rugged and enterprise environments.",
      },
      {
        title: "Enterprise-Grade Management",
        desc: "Optional IPMI monitoring, REST API orchestration and the 4U Tray system enable scalable deployment in airborne, mobile, or vibration-heavy setups.",
      },
    ],
    deploymentReadyPlatforms: [],
  },

  "bryck-ai-cube": {
    category: "Edge AI",
    to: "/products/edge-ai?tab=bryck-ai-cube",
    image: "/products/white_logo/BRYCK AI CUBE_Logo.png",
    // logoimage: "/landing/cube-logos.webp",
    logoimage: "/products/white_logo/BRYCK AI CUBE_Logo.png",
    isAi: true,
    iscube: true,
    isCubeimage: "/sosa.webp",
    datasheet: "/Tsecond_BRYCK-AI-CUBE_datasheet.pdf",
    description:
      "The Bryck AI Cube is an advanced edge AI computing and storage platform from Tsecond, designed to deliver high AI performance and large storage capacity in a rugged, portable form factor. It combines cutting-edge AI accelerators with massive NVMe SSD storage, enabling real-time inferencing and data management directly at the edge without latency or bandwidth issues associated with cloud dependencies.",
    accordionData: [
      {
        title: "AI Configuration",
        content: "Up to 416 TOPS (AI only)",
      },
      {
        title: "Storage",
        content: "Up to 256 TB storage (Storage only)",
      },
      {
        title: "CPU | Memory",
        content: "20 cores (x86 architecture) | 64 GB",
      },
      {
        title: "Network",
        content: "10 Gbps",
      },
      {
        title: "Interface",
        content: "MIL-grade Circular connectors",
      },
      {
        title: "Ports",
        content: "2x 10GbE | 2x 1GbE",
      },
      {
        title: "Dimensions (W x H x D)",
        content: '6.00" x 7.62" x 7.00"',
      },
      {
        title: "Weight",
        content: "Up to 15 lbs",
      },
      {
        title: "Encryption",
        content: "256 Bit, FIPS-140-3",
      },
      {
        title: "Power",
        content:
          "28 VDC nominal (22-33 VDC continuous), 200 W 28 VDC power supply compliant to MIL-STD-704F & MIL-STD-1275",
      },
    ],
    sections: [
      {
        image: "/products/subpage/block-image.webp",
        heading: "High-Performance Edge AI Computing and Storage",
        subDesc: `"Delivering Rugged, Scalable and Secure AI Solutions for Real-Time Edge Applications."`,
        texts: [
          {
            title: "AI Performance",
            content:
              "Up to 1,664 TOPS delivering ultra-fast inferencing for complex AI workloads.",
          },
          {
            title: "Storage Capacity",
            content:
              "Supports up to 512 TB NVMe SSD with 20 GB/s throughput and advanced data de-duplication for expanded capacity.",
          },
          {
            title: "Security Features",
            content:
              "AES 256-bit encryption, tamper-resistant design and automated key management ensure robust data protection.",
          },
          {
            title: "Rugged Design",
            content:
              "Compact and lightweight at 14 lbs, shock-resistant and operable in harsh environments from 0°C to 85°C.",
          },
        ],
      },
      {
        image: "/products/subpage/block-u.2-device-ad.webp",
        heading: "Exceptional Capacity and Throughput for Edge AI",
        subDesc:
          '"Massive Storage with Lightning-Fast Data Access for Real-Time AI Processing."',
        paragraphs: [
          `The Bryck AI Cube is engineered to handle extensive data workloads directly at the edge, providing up to 512 TB of ultra-fast NVMe SSD storage. Its data throughput reaches an impressive 20 GB/s, facilitating rapid data transfer and seamless AI processing without the need for cloud connectivity. Advanced data de-duplication technology further enhances storage efficiency, enabling users to effectively multiply their storage capacity by up to 8 times while maintaining high performance and reliability.This remarkable storage solution is designed to meet the stringent demands of modern edge applications, from {{DEFENCE_TEXT}} and aerospace to smart manufacturing and critical infrastructure. By enabling data to be stored and processed locally, Bryck AI Cube significantly reduces latency and bandwidth costs associated with transmitting data to centralized data centers or clouds. The platform’s rugged, compact design ensures reliable operation in harsh environments, while its modular scalability allows businesses to tailor storage capacity and performance to evolving needs.`,
        ],
        items: [
          {
            title: "High Storage Capacity",
            content:
              "Up to 512 TB NVMe SSD to support massive data requirements.",
          },
          {
            title: "Rapid Data Throughput",
            content:
              "Achieves 20 GB/s throughput for swift data access and processing.",
          },
          {
            title: "Data Efficiency",
            content:
              "Incorporates advanced data de-duplication capable of expanding effective storage by up to 8x.",
          },
          {
            title: "Optimized for Edge",
            content:
              "Combines high capacity and throughput in a rugged, portable design ideal for demanding edge environments.",
          },
        ],
      },
    ],
    hero: {
      title: "COMPACT. RUGGED. MISSION-READY.",
      desc: "Delivering unmatched AI compute and storage at the tactical edge.",
      desc2: `Built for airborne and ground {{DEFENCE_TEXT}} platforms, it thrives in extreme environments while integrating seamlessly into CMOSS and SOSA-aligned systems.`,
      desc3: `BRYCK AI CUBE: Tactical AI power, built to survive where others fail. The BRYCK AI CUBE is a next-generation Edge AI platform engineered for the most demanding {{DEFENCE_TEXT}} environments — from airborne ISR missions to rugged ground vehicles. Compact yet powerful, it delivers petabyte-class storage and high-throughput AI inferencing in a ruggedized, SOSA-aligned form factor. Whether deployed in propeller aircraft or tactical ground units, the CUBE ensures mission-critical performance where traditional systems falter.`,
    },
    sectionTwo: [
      {
        title: "Unrivaled Compute + Storage at the Tactical Edge",
        desc: "With configurations offering up to 256TB of NVMe storage or 416 TOPS of AI performance, the CUBE enables real-time sensor fusion, video analytics and autonomous decision-making — all without relying on cloud connectivity. Hybrid options like 128TB + 208 TOPS strike the perfect balance for edge-heavy workloads.",
      },
      {
        title: "Built for the Battlefield",
        desc: "Designed to operate in 71°C, withstand 40g shocks and comply with MIL-STD-810G, the CUBE is ready for the harshest operational theaters — from desert convoys to high-altitude reconnaissance.",
      },
      {
        title: "Secure, Autonomous and Easy to Manage",
        desc: "Featuring FIPS-140-3 256-bit encryption, self-healing RAID and zero-trust architecture, it protects sensitive data even in disconnected or contested environments. Web-based dashboards and REST APIs simplify orchestration with tools like Ansible and TAK.",
      },
    ],
    keycapabilities: [
      {
        title: "Ultra-Compact SWaP",
        desc: "At just 15 lbs, it delivers rack-scale performance in a carry-on footprint — ideal for mobile and airborne deployments.",
      },
      {
        title: "AI-Ready SDK",
        desc: "Comes with an SDK featuring 100+ pre-trained models for computer vision, NLP and generative AI — fully compatible with TensorFlow, PyTorch and ONNX.",
      },
      {
        title: `{{DEFENCE_TEXT}}-Proven Lineage`,
        desc: `Trusted by allied {{DEFENCE_TEXT}} forces, with tamper-resistant hardware, automated key rotation and DDIL-compliant architecture for secure deployment across land, sea and air.`,
      },
    ],
    deploymentReadyPlatforms: [],
  },
};
