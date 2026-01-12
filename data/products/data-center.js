export const dataCenterProducts = {
  "ai-rack": {
    category: "Data Center",
    id: "airack",
    to: "/products/data-center?tab=ai-rack",
    image: "/products/ai-rack.webp",
    logoimage: "/products/white_logo/AI_Rack_Logo.png",
    description:
      "The BRYCK AI Rack, also known as the BRYCK Tray, is a robust 4U rack-mountable solution designed to seamlessly integrate the powerful BRYCK AI platform with storage servers for demanding edge AI workloads. This system acts as an adaptor between the BRYCK AI compute units and the storage backend, connected via two high-speed PCIe Gen 4.0 x16 cables, enabling rapid data exchange with minimal latency.",

    sections: [
      {
        image: "/products/subpage/block-image.webp",
        heading: "Rugged and Scalable Edge AI Infrastructure",
        subDesc: `"Modular BRYCK AI Integration with Storage Servers via PCIe Gen 4."`,
        texts: [
          {
            title: "",
            content:
              "4U rack-mountable and airborne-deployable system with rugged construction.",
          },
          {
            title: "",
            content:
              "Supports single or dual BRYCK AI modules with PCIe Gen 4.0 x16 connection.",
          },
          {
            title: "",
            content:
              "Simple latch mechanism for secure operation even in high vibration conditions.",
          },
          {
            title: "",
            content:
              "Connectivity includes 8x SFF-8654 and 1x RJ45 1GbE IPMI management port.",
          },
        ],
      },
      {
        image: "/products/subpage/block-u.2-device-ad.webp",
        heading:
          "High-Performance 4U Rack-Mount System for AI Compute and Storage",
        subDesc:
          '"Designed for Harsh Environments with Easy Maintenance and High Reliability."',
        paragraphs: [
          "The BRYCK AI Rack, also known as the BRYCK Tray, is a robust 4U rack-mountable solution designed to seamlessly integrate the powerful BRYCK AI platform with storage servers for demanding edge AI workloads. This system acts as an adaptor between the BRYCK AI compute units and the storage backend, connected via two high-speed PCIe Gen 4.0 x16 cables, enabling rapid data exchange with minimal latency. Engineered for deployment in rugged and airborne environments, the rack features a simple yet secure latch mechanism that ensures consistent operation under high vibration and shock conditions. It supports configurations with one or two BRYCK AI modules, offering scalable AI compute performance up to 1,664 TOPS and large NVMe storage capacities reaching 512 TB with data throughput up to 20 GB/s.",
        ],
        items: [
          {
            title: "",
            content:
              "Compatible with high-performance edge servers or standalone operation.",
          },
          {
            title: "",
            content:
              "Provides up to 1,664 TOPS AI performance depending on configuration.",
          },
          {
            title: "",
            content:
              "Supports up to 512 TB NVMe SSD storage with 20 GB/s throughput.",
          },
          {
            title: "",
            content:
              "Operates in extreme temperatures (0°C to 85°C) with AES 256-bit encryption.",
          },
        ],
      },
    ],
    hero: {
      title: "Enterprise to Edge AI Powerhouse",
      desc: "Unlock Hyperscale AI and Storage in Standard Racks for Seamless Enterprise and Data Center Deployments.",
      desc2:
        "Empower Edge AI with Unmatched Compute and Storage in a Single Rack Solution.",
      desc3: `The AI Rack Solution combines Tsecond’s APU and BRYCK Block into configurable rack systems, optimized for {{DEFENCE_TEXT}}, aerospace, enterprise and data center environments. This modular setup transforms existing U.2 servers into high-density AI platforms, supporting generative AI, LLMs and vision workloads with up to 3PB storage and 7680 TOPS compute per 2U server. In a full 42U rack with 21 x 2U servers (each with 24 U.2 slots), achieve 64.5 petabytes total storage using BRYCK Blocks or 161,280 TOPS compute using APUs, enabling petabyte-scale data handling and massive AI inferencing without PCIe modifications.`,
    },

    sectionTwo: [
      {
        title: "Hyperscale AI Inferencing in Data Centers",
        desc: "Delivers 320 TOPS per APU slot for transformer models and real-time analytics, scaling to 161,280 TOPS in 42U for multi-tenant enterprise workloads like LLMs and computer vision, with low latency under 4.7ms and energy efficiency at 25W per unit.",
      },
      {
        title: "Petabyte Storage for Enterprise Data Lakes",
        desc: "Provides 128TB per BRYCK Block with software-defined RAID and AES-256 encryption, yielding 64.5 petabytes in 42U for secure, high-utilization (99%) storage of vast datasets from sensors, surveillance and AI platforms in critical infrastructure.",
      },
      {
        title: "Unified Edge-to-Core Scalability",
        desc: "Operates from tactical edges (0°C to 60°C) to enterprise data centers, with field-repairable modularity ensuring 99.9% uptime, 3.5GB/s throughput and seamless integration into VPX, edge servers, or hyperscale racks for continuous mission or business operations.",
      },
    ],

    keycapabilities: [
      {
        title: "U.2-Native Architecture",
        desc: "First AI processor and SSD in U.2 form factors, freeing PCIe resources for instant scaling in enterprise servers—up to 64.5 petabytes storage or 161,280 TOPS in 42U—without custom hardware or lane constraints.",
      },
      {
        title: "Fault-Tolerant Modularity",
        desc: "Eight independent NVMe controllers per BRYCK Block and AI processors per APU eliminate single points of failure, supporting RAID 5/6, erasure coding and hot-swappable repairs for enterprise reliability beyond traditional SSDs.",
      },
      {
        title: "Extreme Density and Efficiency",
        desc: "Achieves 3PB storage and 7680 TOPS per 2U, scaling to rack-level hyperscale in data centers at 25W per slot, outperforming GPU clusters in power usage for vision tasks like 240 FPS 4K YOLOv11m.",
      },
      {
        title: "Rugged Versatility for Hybrid Deployments",
        desc: "Built for 0°C to 60°C with shock-resistant metal enclosures, compatible with edge (VPX, mobile) and data center servers, enabling secure data mobility and AI acceleration across bandwidth-constrained enterprise networks.",
      },
      {
        title: "Framework-Agnostic Integration",
        desc: "Supports TensorFlow, PyTorch, ONNX and pre-trained models via AI SDK, facilitating rapid enterprise adoption for generative AI and analytics, trusted in sectors from Boeing to government data centers.",
      },
    ],
    deploymentReadyPlatforms: [],
  },

  "bronto-stor": {
    category: "Data Center",
    to: "/products/data-center?tab=bronto-stor",
    image: "/products/bronto-stor-v2.webp",
    logoimage: "/products/white_logo/BRONTO STOR_Logo.png",
    datasheet: "/Tsecond_BRONTO-STOR_datasheet.pdf",
    description:
      "BRYCK Bronto Stor is a rugged, compact and high-performance AI inferencing platform integrated with high-speed data storage designed for edge environments such as drones, robotics, autonomous vehicles and video cameras. It provides a small form factor solution delivering unmatched edge AI compute with integrated NVMe storage, enabling real-time inference at the edge where data is generated, reducing dependency on cloud connectivity and data centers.",
    accordionData: [
      {
        title: "Storage Node (All Flash)",
        content:
          "2U 4 Node server with up to 1.5 petabytes NVMe storage per server, 2x 100 Gbe Ethernet ports, 256GB memory per node, AMD EPYC 64 core processor",
      },
      {
        title: "Storage Node (Spinning Media)",
        content:
          "2U 4 Node server with up to 250 TB HDD storage per server, 2x 10 Gbe Ethernet ports, 256GB memory per node, AMD EPYC 64 core processor",
      },
      {
        title: "Capacity (All Flash)",
        content: "Minimum 64TB, Maximum 8 Exabyte",
      },
      {
        title: "Capacity (Spinning Media)",
        content:
          "Minimum 64TB, Maximum 8 Exabyte. Optional JBOD up to 9 petabytes",
      },
      {
        title: "Maximum Storage Nodes (All Flash)",
        content: "Up to 8,000 storage nodes",
      },
      {
        title: "Maximum Storage Nodes (Spinning Media)",
        content: "Up to 8,000 storage nodes",
      },
      {
        title: "Data Security & Redundancy (All Flash)",
        content:
          "AES 256bit encryption with Replication / Erasure Coding. Up to 8,000 snapshots supported",
      },
      {
        title: "Data Security & Redundancy (Spinning Media)",
        content:
          "AES 256bit encryption with Replication / Erasure Coding. Up to 8,000 snapshots supported",
      },
      {
        title: "Performance (All Flash)",
        content:
          "30 GB/sec (Scales 10 GB/secs per node addition). Supports up to 10,000 containers with NFS, SMB, RDMA, S3 & POSIX file access protocols",
      },
      {
        title: "Performance (Spinning Media)",
        content:
          "3 GB/sec (Scales 1 GB/sec per node addition). Supports up to 10,000 containers with NFS, SMB, RDMA, S3 & POSIX file access protocols",
      },
    ],
    sections: [
      {
        image: "/products/subpage/block-image.webp",
        heading: "Ultra-Compact Rugged AI Storage for Edge Devices",
        subDesc: `"Optimized for Real-Time AI Workloads in Challenging Environments."`,
        texts: [
          {
            title: "AI Compute Performance",
            content: "104 TOPS optimized for INT8 precision",
          },
          {
            title: "Storage Capacity",
            content: "Up to 64 TB NVMe SSD with 1 GB/s throughput",
          },
          {
            title: "Latency",
            content:
              " Less than 4.7 milliseconds supporting real-time AI inferencing",
          },
          {
            title: "Processor",
            content: "6 ARM A78 cores provide efficient AI and compute power.",
          },
        ],
      },
      {
        image: "/products/subpage/block-u.2-device-ad.webp",
        heading:
          "Powerful and Secure AI Inferencing with Integrated Storage in a Lightweight Form Factor",
        subDesc:
          '"Lightweight Edge AI Platform with Enterprise-Class Security and Reliability."',
        paragraphs: [
          "The BRYCK Bronto Stor is a pioneering edge AI platform designed specifically for compact, high-speed inferencing and storage where size, power and resilience are critical. Catering to use cases such as autonomous drones, smart cameras, industrial robots and mobile AI devices, it delivers 104 TOPS of AI performance with INT8 precision in a rugged, MIL-STD certified enclosure. The integrated NVMe SSD storage provides up to 64 TB capacity with data throughput of 1 GB/s, enabling rapid data access and processing locally to reduce latency and dependence on cloud infrastructure. Equipped with six ARM A78 cores, the platform balances powerful AI computation with efficient energy use, consuming up to 64 watts of power.",
        ],
        items: [
          {
            title: "Security",
            content:
              "AES 256-bit hardware encryption, tamper-resistant hardware.",
          },
          {
            title: "Ruggedness",
            content: "MIL-STD certified, operates from 0°C to 85°C.",
          },
          {
            title: "Portability",
            content:
              "Compact and lightweight, approximately 3.5” x 4.5” x 1.5” and 1 lb in weight.",
          },
          {
            title: "Software Compatibility",
            content:
              "Supports TensorFlow, TensorFlow Lite, Keras, PyTorch, ONNX with pre-trained models and SDK.",
          },
        ],
      },
    ],
    hero: {
      title:
        "Scale Exabyte, Ignite AI: BRONTOSTOR – Unified Storage for the Edge Revolution",
      desc: "Empower exabyte-scale AI and edge computing with hyperconverged, software-defined storage that delivers unmatched performance and flexibility.",
      desc2:
        "BRONTOSTOR powers AI/ML and edge computing with software-defined, hyperconverged storage scaling to 8 exabyte, low-latency access and multi-protocol support on your hardware.",
      desc3: `BRONTOSTOR is a high-performance, distributed data platform designed for AI/ML, cloud and enterprise environments, scaling seamlessly from 64TB to 8 exabyte across up to 8,000 nodes. It supports file, block and object storage under a single global namespace, ensuring low-latency access and high throughput for demanding workloads on customer-chosen hardware like NVMe SSDs or HDDs. Ideal for micro cloud datacenters and edge deployments, it integrates with Linux, Kubernetes and NVIDIA GPU direct storage for real-time analytics in industries such as telecom, manufacturing and {{DEFENCE_TEXT}}.`,
    },

    sectionTwo: [
      {
        title: "Edge AI Optimization",
        desc: `BRONTOSTOR excels in compact, low-latency environments like {{DEFENCE_TEXT}} and remote operations, providing localized processing with GPU acceleration and up to 30 GB/sec throughput in all-flash setups to support real-time AI/ML inferencing without cloud dependency.`,
      },
      {
        title: "Scalable Hybrid Deployments",
        desc: "For growing enterprises in manufacturing and hyperscalers, its software-defined architecture allows effortless expansion to exabyte while unifying storage protocols (NFS, SMB, S3) across hybrid clouds, reducing complexity in multi-site operations.",
      },
      {
        title: "Secure, Cost-Effective Storage",
        desc: `In high-security sectors like {{DEFENCE_TEXT}} electronics, BRONTOSTOR offers AES-256 encryption, up to 8,000 snapshots and erasure coding for data redundancy, running on affordable customer hardware to lower TCO while handling up to 10,000 containers.`,
      },
    ],

    keycapabilities: [
      {
        title: "Massive Exabyte Scalability",
        desc: "Unlike traditional storage, BRONTOSTOR scales to 8 exabyte with a single namespace, supporting 8,000 nodes for seamless growth in AI-driven data lakes without silos.",
      },
      {
        title: "Unified Multi-Protocol Support",
        desc: "It consolidates file, block and object access (including RDMA and POSIX) in one platform, eliminating the need for separate systems and simplifying diverse workloads from containers to REST APIs.",
      },
      {
        title: "Software-Defined Flexibility",
        desc: "Deployable on any hardware (NVMe, SAS/SATA, JBOD), it avoids vendor lock-in, offering easy management and Linux-based operations tailored to custom edge or cloud setups.",
      },
      {
        title: "Superior Performance at Edge",
        desc: "Delivers ultra-low latency with 30 GB/sec in all-flash (scaling 10 GB/sec per node) or 3 GB/sec in HDD modes, optimized for NVIDIA GPU direct storage in AI/ML, outperforming rigid proprietary solutions.",
      },
      {
        title: "Robust Data Protection",
        desc: `Features advanced AES-256 encryption, replication, erasure coding and async replication across sites, providing enterprise-grade security and up to 8,000 snapshots for mission-critical applications like {{DEFENCE_TEXT}} storage.`,
      },
    ],
    deploymentReadyPlatforms: [],
  },

  "t2-fx": {
    category: "Data Center",
    id: "t2fx",
    to: "/products/data-center?tab=t2-fx",
    image: "/products/T2-FX.webp",
    logoimage: "/products/white_logo/T2FX_Logo.png",
    datasheet: "/Tsecond_T2-FX_datasheet.pdf",
    description: `T2-FX is a 2U rack-mountable, NVMe all-flash storage system engineered for high-throughput, mission-critical environments. It delivers exceptional performance, reliability and security for demanding workflows across Media, Aerospace and {{DEFENCE_TEXT}} sectors.`,
    accordionData: [
      {
        title: "Model",
        content: "T2FX-24",
      },
      {
        title: "CPU",
        content: "4th Generation AMD EPYC™ Processors",
      },
      {
        title: "Processor core available",
        content: "Up to 96, depending on processor",
      },
      {
        title: "Capacity",
        content: "Up to 3 petabytes",
      },
      {
        title: "Power supply type",
        content: "2 Flexible Slot power supplies maximum",
      },
      {
        title: "Memory",
        content: "256 GB (max 6.0 TB)",
      },
      {
        title: "NVMe Drive Slots",
        content: "24",
      },
      {
        title: "Network controller",
        content: "100/40/25/10/1Gbe x2",
      },
      {
        title: "Management",
        content: "BRONTO STOR",
      },
    ],
    sections: [
      {
        image: "/products/subpage/t2fx-block1.webp",
        heading: "Unified Storage Solution for the Modern Edge",
        subDesc: `"T2-FX redefines edge-to-core data infrastructure with hyperconverged, self-healing storage that ensures data availability, consistency and performance—anywhere you deploy."`,
        texts: [
          {
            title: "High Throughput Architecture",
            content:
              "Parallel I/O architecture with optimized NVMe performance enables ultra-fast data ingestion, retrieval and analysis.",
          },
          {
            title: "Self-Healing Platform",
            content:
              "Built-in software stack ensures continuous data integrity, protection from hardware and software failures and automated recovery.",
          },
          {
            title: "Flexible Data Access",
            content:
              "Native support for NFS, SMB and S3 protocols allows seamless integration into enterprise and cloud environments.",
          },
        ],
      },
      {
        image: "/products/subpage/t2fx-block2.webp",
        heading: "Seamless Cloud and Edge Integration",
        subDesc: `"Designed to bridge cloud and edge workloads effortlessly, T2-FX ensures consistent performance and management across distributed environments."`,
        paragraphs: [
          "With native support for AWS S3, Azure Blob and Google Cloud Object Storage, T2-FX simplifies hybrid cloud deployment while maintaining control and security of mission-critical data.",
          "The BRONTO STOR management interface offers comprehensive performance monitoring, system health tracking and data access management through web and REST APIs.",
          "Deployable anywhere—from enterprise data centers to tactical edge missions—T2-FX accelerates data capture, processing and analysis while maintaining rugged reliability and operational flexibility.",
        ],
        items: [
          {
            title: "Media & Entertainment",
            content:
              "Delivers ultra-fast, parallel data access for real-time editing, rendering and post-production pipelines.",
          },
          {
            title: `Aerospace & {{DEFENCE_TEXT}}`,
            content:
              "Rugged, secure data storage designed for high-performance mission systems and intelligence applications.",
          },
          {
            title: "Industrial Edge",
            content:
              "Supports AI-driven analytics, sensor data capture and real-time edge computation with superior uptime.",
          },
          {
            title: "Cloud-Connected Data Centers",
            content:
              "Integrates with leading cloud platforms for hybrid workflows and multi-site data replication.",
          },
        ],
      },
    ],
    hero: {
      title: "T2-FX: Unified NVMe Storage for Mission-Critical Environments",
      desc: "T2-FX is a 2U rack-mountable, NVMe all-flash storage system engineered for high-throughput, mission-critical environments.",
      desc2: `It delivers exceptional performance, reliability and security for demanding workflows across Media, Aerospace and {{DEFENCE_TEXT}} sectors.`,
      desc3:
        "T2-FX redefines edge-to-core data infrastructure with hyperconverged, self-healing storage that ensures data availability, consistency and performance—anywhere you deploy.",
    },

    sectionTwo: [
      {
        title: "High Throughput Architecture",
        desc: "Parallel I/O architecture with optimized NVMe performance enables ultra-fast data ingestion, retrieval and analysis.",
      },
      {
        title: "Self-Healing Platform",
        desc: "Built-in software stack ensures continuous data integrity, protection from hardware and software failures and automated recovery.",
      },
      {
        title: "Flexible Data Access",
        desc: "Native support for NFS, SMB and S3 protocols allows seamless integration into enterprise and cloud environments.",
      },
      {
        title: "Seamless Cloud and Edge Integration",
        desc: "Designed to bridge cloud and edge workloads effortlessly, T2-FX ensures consistent performance and management across distributed environments. Native support for AWS S3, Azure Blob and Google Cloud Object Storage simplifies hybrid cloud deployment while maintaining control and security of mission-critical data.",
      },
    ],

    keycapabilities: [
      {
        title: "Media & Entertainment",
        desc: "Delivers ultra-fast, parallel data access for real-time editing, rendering and post-production pipelines.",
      },
      {
        title: `Aerospace & {{DEFENCE_TEXT}}`,
        desc: "Rugged, secure data storage designed for high-performance mission systems and intelligence applications.",
      },
      {
        title: "Industrial Edge",
        desc: "Supports AI-driven analytics and high-volume edge data capture for real-time operational insights.",
      },
    ],
  },

  "t2-fxr": {
    category: "Data Center",
    id: "t2-fxr",
    to: "/products/data-center?tab=t2-fxr",
    image: "/products/T2-FXR.webp",
    logoimage: "/products/white_logo/T2 FXR_Logo.png",
    datasheet: "/Tsecond_T2-FXR_datasheet.pdf",
    description: "PETABYTE-SCALE STORAGE AND AI THAT MEETS TSA CABIN BAG SPECS",
    accordionData: [
      {
        title: "TRANSPORT CASE",
        content:
          "RACK MOUNTING INTO TSA CARRY-ON OPERATIONAL COMPLIANT CASE WITH TELESCOPING HANDLE AND WHEELS",
      },
      {
        title: "CAPACITY",
        content: "128 TB, 256 TB, 512 TB, 1 petabytes, RAID 5/6 SUPPORT",
      },
      {
        title: "WEIGHT",
        content: "30 lbs",
      },
      {
        title: "DIMENSIONS (WxHxT)",
        content:
          '9" x 21.75" x 13.875" (Complete system including operational hard case)',
      },
      {
        title: "MEMORY",
        content: "2 TB 3200 MHZ ECC RAM",
      },
      {
        title: "CPU",
        content: "128 CORES AMD EPYC PROCESSOR",
      },
      {
        title: "GPU",
        content: "NVIDIA RTX4000",
      },
      {
        title: "NETWORK",
        content:
          "8 ETHERNET PORTS AVAILABLE FOR CONFIGURATION, 2x 100Gbps ETHERNET PORTS AND IPMI (REMOTE MANAGEMENT), 2x 100G INTEL ETHERNET ADAPTOR, OPTIONS FOR MULTIPLE 4x1G, 4x10G SFP+, 2x25G SF28, 2x40G QSFP28, 1x100G, 2x100G QSFP28 NIC CARDS",
      },
      {
        title: "THROUGHPUT",
        content: "100 Gbps NETWORK DATA ACCESS THROUGHPUT",
      },
      {
        title: "POWER",
        content: "1000 W MAX",
      },
      {
        title: "OPERATING TEMPERATURE",
        content: "0°C–40°C / 32°F–104°F",
      },
      {
        title: "NON-OPERATING TEMPERATURE",
        content: "-20°C–70°C / -4°F–158°F",
      },
      {
        title: "OPERATING SYSTEMS",
        content: "UBUNTU, RED HAT LINUX, WINDOWS SERVER",
      },
      {
        title: "CLOUD INTEGRATION",
        content: "AWS S3, AZURE BLOB, GOOGLE CLOUD OBJECT",
      },
      {
        title: "SECURITY",
        content:
          "AES-256 ENCRYPTION, KEY MANAGEMENT SYSTEM INTEGRATION, SELF-ENCRYPTED NVME SSD, TAMPER-RESISTANT STORAGE DRIVES, SELF-HEALING AUTO DATA CORRUPTION RECOVERY",
      },
    ],
    hero: {
      title: "RUGGEDIZED HIGH PERFORMANCE EDGE AI   FLYAWAY KIT",
      desc: "PETABYTE-SCALE STORAGE AND AI THAT MEETS  TSA CABIN BAG SPECS",
      desc2:
        "The world’s most powerful edge compute, store and  AI Fly Away Kit.",
      desc3:
        "Tactical deployment Fly Away Kits (FAK) require not just high-performance  CPUs and memory, but also as much storage as possible to collect, process  and analyze sensor data at the edge. Tsecond’s T2FX-R is the only solution in  the market that brings this capability in a form factor that is TSA cabin  baggage compliant for easy transport by operators.",
    },

    sectionTwo: [
      {
        title: "TSA Carry-On Compliant Flyaway Kit",
        desc: "MIL-STD rugged transport case with telescoping handle, wheels and <30 lbs weight (including space for laptop); quick field setup and repairable components for rapid tactical deployment.",
      },
      {
        title: "Petabyte-Scale All-Flash Storage",
        desc: "Up to 1 petabytes NVMe storage (128/256/512 TB options) with RAID 5/6, self-encrypting SSDs, tamper-resistant drives and self-healing auto data corruption recovery.",
      },
      {
        title: "Hyperconverged Edge AI Power",
        desc: "128 AMD EPYC cores, 2 TB 3200 MHz ECC RAM and NVIDIA RTX 4000 GPU for local model training/inference, running 120+ pre-trained models and LLMs (LLaMA, Gemma, Mistral, Qwen) completely air-gapped.",
      },
      {
        title: "100 Gbps Network Throughput",
        desc: "8 configurable Ethernet ports + 2x 10 GbE base; options for 100G QSFP28, 40G/25G SFP28, or 10G/1G SFP+ NICs—ideal for cyber analytics, forensics and high-rate data ingest.",
      },
      {
        title: "BRYCK OS with Full Ecosystem",
        desc: "Native support for Ubuntu/Red Hat/Windows, VMware vSphere, containers/VMs, AWS Systems Manager, S3/Azure Blob/GCP Object integration and API-based air-gapped operation.",
      },
    ],

    keycapabilities: [
      {
        title: `{{DEFENCE_TEXT}} & Intelligence`,
        desc: "ISR sensor fusion, real-time video/object analytics, air-gapped LLM decisioning",
      },
      {
        title: "Government & Public Sector",
        desc: "Secure data collection/processing in disconnected areas",
      },
      {
        title: "Enterprise Edge AI",
        desc: "Generative AI model training/inference without cloud dependency",
      },
    ],
  },

  "t2-hx": {
    category: "Data Center",
    id: "t2fx",
    to: "/products/data-center?tab=t2-hx",
    image: "/products/T2-HX.webp",
    logoimage: "/products/white_logo/T2HX_Logo.png",
    datasheet: "/Tsecond_T2-HX_datasheet.pdf",
    description: `T2-HX is a 2U rack-mountable, spinning media-based storage system engineered for cost-efficient performance. With up to 250TB raw capacity and advanced self-healing capabilities, it ensures reliable, secure and high-throughput data storage for Media, {{DEFENCE_TEXT}} and Enterprise applications.`,
    accordionData: [
      {
        title: "TRANSPORT CASE",
        content:
          "RACK MOUNTING INTO TSA CARRY-ON OPERATIONAL COMPLIANT CASE WITH TELESCOPING HANDLE AND WHEELS",
      },
      {
        title: "CAPACITY",
        content: "128 TB, 256 TB, 512 TB, 1 petabytes, RAID 5/6 SUPPORT",
      },
      {
        title: "WEIGHT",
        content: "30 lbs",
      },
      {
        title: "DIMENSIONS (WxHxT)",
        content:
          '9" x 21.75" x 13.875" (Complete system including operational hard case)',
      },
      {
        title: "MEMORY",
        content: "2 TB 3200 MHZ ECC RAM",
      },
      {
        title: "CPU",
        content: "128 CORES AMD EPYC PROCESSOR",
      },
      {
        title: "GPU",
        content: "NVIDIA RTX4000",
      },
      {
        title: "NETWORK",
        content:
          "8 ETHERNET PORTS AVAILABLE FOR CONFIGURATION, 2x 100Gbps ETHERNET PORTS AND IPMI (REMOTE MANAGEMENT), 2x 100G INTEL ETHERNET ADAPTOR, OPTIONS FOR MULTIPLE 4x1G, 4x10G SFP+, 2x25G SF28, 2x40G QSFP28, 1x100G, 2x100G QSFP28 NIC CARDS",
      },
      {
        title: "THROUGHPUT",
        content: "100 Gbps NETWORK DATA ACCESS THROUGHPUT",
      },
      {
        title: "POWER",
        content: "1000 W MAX",
      },
      {
        title: "OPERATING TEMPERATURE",
        content: "0°C–40°C / 32°F–104°F",
      },
      {
        title: "NON-OPERATING TEMPERATURE",
        content: "-20°C–70°C / -4°F–158°F",
      },
      {
        title: "OPERATING SYSTEMS",
        content: "UBUNTU, RED HAT LINUX, WINDOWS SERVER",
      },
      {
        title: "CLOUD INTEGRATION",
        content: "AWS S3, AZURE BLOB, GOOGLE CLOUD OBJECT",
      },
      {
        title: "SECURITY",
        content:
          "AES-256 ENCRYPTION, KEY MANAGEMENT SYSTEM INTEGRATION, SELF-ENCRYPTED NVME SSD, TAMPER-RESISTANT STORAGE DRIVES, SELF-HEALING AUTO DATA CORRUPTION RECOVERY",
      },
    ],
    sections: [
      {
        image: "/products/subpage/block-image.webp",
        heading: "Universally Compatible Data Capture, Process and Store",
        subDesc:
          "Deploy T2-HX anywhere — from enterprise data centers to mobile edges — for capturing, processing and storing massive datasets efficiently.",
        texts: [
          {
            title: "Cost-Optimized File & Object Storage",
            content:
              "HDD-based design balances capacity and performance, delivering scalable and affordable storage without compromising reliability.",
          },
          {
            title: "Enterprise-Grade Features",
            content:
              "Supports RAID 5/6, snapshots, self-healing protection and automated recovery against hardware or software failures.",
          },
          {
            title: "Unified Storage Solution",
            content:
              "Handles all formats — File and Object — through a single platform with a user-friendly dashboard and remote monitoring.",
          },
        ],
      },
      {
        image: "/products/subpage/block-u.2-device-ad.webp",
        heading: "Seamless Integration with Cloud and Edge Ecosystems",
        subDesc:
          "T2-HX bridges on-premise, edge and multi-cloud environments, ensuring seamless data movement and analytics acceleration.",
        paragraphs: [
          "T2-HX integrates easily into existing IT infrastructures using standard access interfaces — eliminating vendor lock-in and simplifying deployment across environments.",
          "Its high-throughput architecture enables parallel data processing, accelerating analysis and insights from edge to core.",
          "Designed for security and longevity, T2-HX employs AES-256 encryption and a resilient build for reliable operation in mission-critical workflows.",
        ],
        items: [
          {
            title: "Flexible Deployment",
            content:
              "Deploy at typical edges, mobile units, or enterprise data centers.",
          },
          {
            title: "Advanced Monitoring",
            content:
              "Real-time system health and usage tracking through BRYCK software.",
          },
          {
            title: "Cloud Integration",
            content:
              "Native support for AWS S3, Azure Blob, Google Cloud Object Storage and private cloud environments.",
          },
          {
            title: "Built for Scale",
            content:
              "Easily expand capacity without downtime, maintaining data consistency and access speed.",
          },
        ],
      },
    ],

    hero: {
      title: "Cost-Optimized, Universally Compatible File & Object Storage",
      desc: "Meet T2-HX 2U HDD-based system delivering up to 264 TB with AES-256 encryption, self-healing software and NFS/SMB/S3 support for seamless datacenter and enterprise deployments.",
      desc2:
        "Unlock Cost-Optimized, High-Capacity Storage for Datacenter Excellence",
      desc3: `The T2-HX is a 2U rack-mountable HDD-based file and object storage system designed for enterprise datacenters, featuring 12 SAS/SATA drives with up to 264 TB raw capacity. Powered by 4th Generation AMD EPYC processors (up to 32 cores) and 64 GB memory, it integrates Bryck software for seamless NFS, SMB and S3 access, enabling efficient data capture, processing and storage in demanding environments like enterprise, {{DEFENCE_TEXT}} and media workflows. With dual M.1 GbE networking, RAID 5/6 protection and a 3-year warranty, it ensures reliable, scalable performance for enterprise-scale operations.`,
    },

    sectionTwo: [
      {
        title: "Scalable High-Capacity Deployment",
        desc: "T2-HX delivers up to 264 TB of raw storage in a compact 2U form factor, ideal for datacenters handling massive datasets from AI inferencing, edge computing and federal data migrations, allowing seamless expansion without proprietary lock-ins.",
      },
      {
        title: "Enhanced Data Security and Resilience",
        desc: `Built-in AES-256 hardware-accelerated encryption and self-healing software protect against hardware/software failures, snapshots and corruption, making it a perfect fit for enterprise environments requiring compliant, secure storage for sensitive {{DEFENCE_TEXT}} and aerospace applications.`,
      },
      {
        title: "Accelerated Insights and Integration",
        desc: "Parallel I/O architecture combined with cloud-native S3, Azure BLOB and Google Object support speeds up data processing and analytics at the edge or core datacenter, enabling enterprises to integrate with existing infrastructures for faster ROI on storage investments.",
      },
    ],

    keycapabilities: [
      {
        title: "Cost-Efficient Spinning Media Design",
        desc: "Ultra-high-density T2-HX leverages affordable SAS/SATA HDDs for high-capacity needs at lower TCO, optimized for sequential workloads in enterprise datacenters without sacrificing throughput.",
      },
      {
        title: "Universal Protocol Compatibility",
        desc: "Supports simultaneous NFS, SMB and S3 interfaces with no vendor lock-in, allowing effortless deployment in hybrid cloud environments for datacenter flexibility.",
      },
      {
        title: "Integrated Self-Healing Stack",
        desc: "Advanced Bryck software provides automated RAID 5/6 snapshots and failure recovery, differentiating it from basic storage by ensuring data consistency and uptime in mission-critical enterprise setups.",
      },
      {
        title: "Hardware-Accelerated Security",
        desc: `AES-256 encryption at the hardware level secures data in transit and at rest, setting it apart for regulated industries like {{DEFENCE_TEXT}} where advanced protection from breaches are paramount.`,
      },
      {
        title: "Edge-to-Core Versatility",
        desc: "2U rack mount design with AMD EPYC processing enables deployment from mobile edges to full datacenters, uniquely bridging on-premises enterprise storage with cloud analytics for agile data workflows.",
      },
    ],

    deploymentReadyPlatforms: [],
  },
};
