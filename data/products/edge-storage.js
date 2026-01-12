export const edgeStorageProducts = {
  "bryck-block": {
    category: "Edge Storage",
    to: "/products/edge-storage?tab=bryck-block",
    image: "/products/block-image.webp",
    logoimage: "/products/white_logo/BRYCK Block_Logo.png",
    isCube: false,
    datasheet: "/Tsecond_BRYCK-block2_datasheet.pdf",
    description:
      "BRYCK Block U.2 is a modular, high-capacity and fault-tolerant NVMe SSD storage solution specifically designed for AI-driven workloads at the edge. It features a compact U.2 form factor that allows easy integration with existing edge deployments and seamless scalability to meet growing data and processing requirements. Equipped with eight independently managed modular NVMe controllers, BRYCK Block U.2 delivers flexible, high-performance storage optimized for demanding real-time AI applications.",
    accordionData: [
      {
        title: "Capacity",
        content: "64 TB, 128 TB",
      },
      {
        title: "Form Factor",
        content: "U.2",
      },
      {
        title: "Interface",
        content: "NVMe | PCIe",
      },
      {
        title: "Dimensions (WxHxT)",
        content: '2.75" x 3.95" x 0.60"',
      },
      {
        title: "Encryption",
        content: "AES-256 (TCG Opal 2.0)",
      },
      {
        title: "Enclosure",
        content: "Metal Block Cabinet",
      },
      {
        title: "Power",
        content: "25W",
      },
      {
        title: "Operating Temperature",
        content: "0°C to 60°C",
      },
      {
        title: "Non Operating Temperature",
        content: "-40°C to 70°C",
      },
    ],
    sections: [
      {
        image: "/products/subpage/block-image.webp",
        heading: "BRYCK Block U.2: Modular, Rugged NVMe Storage for Edge AI",
        subDesc: `"Compact 128TB U.2 NVMe SSD with Superior Performance and Resilience."`,
        texts: [
          {
            title: "Storage Capacity",
            content: "128 TB raw storage in a compact U.2 form factor.",
          },
          {
            title: "Modular Architecture",
            content:
              " Eight independent NVMe controllers for scalable performance.",
          },
          {
            title: "Fault Tolerance Options",
            content:
              "Software-configurable RAID-5, RAID-6 and erasure coding for data resilience.",
          },
          {
            title: "High Throughput",
            content:
              "Up to 20 GB/s data transfer rate for real-time edge AI workloads.",
          },
        ],
      },
      {
        image: "/products/subpage/block-u.2-device-ad.webp",
        heading:
          "Revolutionizing Edge Infrastructure with Fault-Tolerant, Scalable AI Storage",
        subDesc:
          '"Tailored for Mission-Critical AI Workloads in Harsh Environments."',
        paragraphs: [
          `The BRYCK Block U.2 represents a groundbreaking approach to AI-driven edge storage, offering unmatched modularity, resilience and performance in a compact form factor. Designed specifically for the rigorous demands of real-time AI workloads in sectors such as {{DEFENCE_TEXT}}, aerospace, industrial automation and critical infrastructure, this solution provides 128 TB of raw NVMe SSD storage capacity. Its eight modular NVMe controllers operate independently, allowing customizable and fault-tolerant configurations through software-controlled RAID-5, RAID-6, or erasure coding. With a data throughput reaching up to 20 GB/s and advanced AES 256-bit encryption, the BRYCK Block U.2 ensures fast, secure data handling and makes it ideal for environments where data integrity and security are paramount.`,
        ],
        items: [
          {
            title: "Security",
            content:
              "AES 256-bit hardware encryption for enterprise-grade data protection.",
          },
          {
            title: "Rugged Design",
            content:
              "Field-replaceable and built to withstand harsh environments and temperature ranges of 0°C to 85°C.",
          },
          {
            title: "Low Power Consumption",
            content: "Maximum 64 W for energy-efficient edge deployments.",
          },
        ],
      },
    ],
    hero: {
      title: "EDGE-READY 128TB NVMe SSD",
      desc: "In the demanding world of mission-critical operations, where data integrity and uninterrupted access define success, BRYCK Block stands as the pinnacle of rugged storage innovation.",
      desc2:
        "World’s first fault-tolerant 128TB U.2 SSD — unbreakable storage for mission-critical edges.",
      desc3: `BRYCK Block is a revolutionary modular NVMe SSD designed for tactical and rugged environments in {{DEFENCE_TEXT}}, aerospace, industrial and critical infrastructure sectors. Featuring eight independent NVMe modules within a single U.2 form factor, it delivers 128TB of high-throughput storage with built-in fault tolerance, enabling seamless integration into edge servers, VTX systems and data centers with uninterrupted continuous data access and protection in bandwidth-constrained settings. It operates at just 25W while supporting AES-256 encryption and temperatures from 0°C to 60°C.`,
    },

    sectionTwo: [
      {
        title: "Unmatched Reliability in Harsh Conditions",
        desc: `Ideal for {{DEFENCE_TEXT}} and aerospace deployments, BRYCK Block ensures uninterrupted data access and system survivability in contested environments, supporting real-time data processing from battlefield sensors to airborne platforms with no single point of failure.`,
      },
      {
        title: "Scalable Edge Storage Infrastructure",
        desc: "Perfect for industrial and critical infrastructure, its modular design scales to 1PB in 1U servers, handling massive data volumes like over 25,000 hours of HD surveillance footage and years of sensor data from drones and satellites, optimizing space and power in mobile or embedded systems.",
      },
      {
        title: "Secure Data Mobility",
        desc: "Tailored for bandwidth-starved networks, BRYCK Block facilitates secure data offload and transport with software-defined RAID and erasure coding, making it essential for federal and hyperscaler operations requiring high storage utilization and rapid field repairs.",
      },
    ],

    keycapabilities: [
      {
        title: "Modular Eight-Controller Architecture",
        desc: "Unlike single-controller SSDs, BRYCK Block uses eight independent NVMe controllers for true fault tolerance and field-repairability, minimizing downtime in tactical scenarios.",
      },
      {
        title: "Edge-Optimized Ruggedness",
        desc: "Built for tactical use beyond data centers, it withstands up to 60°C operating temperatures and harsh conditions, addressing vulnerabilities of hyperscale SSDs in non-climate-controlled environments.",
      },
      {
        title: "Superior Storage Efficiency",
        desc: "Achieves 99% utilization via erasure coding and RAID 5/6, reducing overhead compared to traditional 96%-storage solutions and enabling petabyte-scale capacity in compact 1U/2U setups.",
      },
      {
        title: "Low-Power, High-Throughput Performance",
        desc: "Delivers 3.5 GB/s sustained throughput at only 25W, outperforming power-hungry alternatives for energy-constrained edge deployments such as aircraft or forward bases.",
      },
      {
        title: "Plug-and-Play Versatility",
        desc: "Seamlessly fits standard U.2 slots across BRYCK Mini, edge servers, VTX and data centers, eliminating costly hardware changes while supporting TCG Opal 2.0 encryption for secure, compliant operations.",
      },
    ],

    deploymentReadyPlatforms: [],
  },

  "bryck-mini": {
    category: "Edge Storage",
    to: "/products/edge-storage?tab=bryck-mini",
    image: "/products/BRYCK-Mini1.webp",
    logoimage: "/products/white_logo/BRYCK Mini_Logo.png",
    isCube: false,
    datasheet: "/Tsecond_BRYCK-Mini2_datasheet.pdf",
    description:
      "The BRYCK Mini is a groundbreaking edge AI platform that seamlessly integrates cutting-edge AI computation with high-speed NVMe storage in a rugged, portable package well-suited for diverse and challenging environments. Offering up to 832 TOPS of inferencing performance alongside 128 TB of storage throughput at 20 GB/s, it enables real-time AI processing with ultra-low latency of less than 4.7 milliseconds. The platform includes powerful ARM cores and dedicated AI accelerators, supporting popular AI frameworks for flexible deployment.",
    accordionData: [
      {
        title: "Storage",
        content: "Up to 512 TB storage",
      },
      {
        title: "CPU",
        content: "16 ARM v8.2 + A78 Hercules Cores",
      },
      {
        title: "CPU | Memory",
        content: "48 GB",
      },
      {
        title: "Throughput",
        content: "5+ GB/s",
      },
      {
        title: "Connector Interface",
        content:
          "SFP28/ QSFP28 (2x 100 GbE or 8x 25 GbE) RJ45 1x GbE IPMI Serial/MGMT Console",
      },
      {
        title: "Ports",
        content: "2x 10GbE | 2x 1GbE",
      },
      {
        title: "Dimension (WxHxL)",
        content: '3.0" x 7.0" x 13.5"',
      },
      {
        title: "Weight",
        content: "11 lbs",
      },
      {
        title: "Encryption",
        content: "AES 256 Bit",
      },
      {
        title: "Power",
        content: "260 W (MAX)",
      },
    ],
    sections: [
      {
        image: "/products/subpage/block-image.webp",
        heading: "Compact and Powerful Edge AI Platform",
        subDesc: `"Integrated Compute and High-Speed NVMe Storage in a Portable Design."`,
        texts: [
          {
            title: "AI Performance",
            content: "Up to 832 TOPS with INT8 precision for fast inferencing.",
          },
          {
            title: "Storage Capacity",
            content: "Up to 128 TB NVMe SSD with 20 GB/s data throughput.",
          },
          {
            title: "Latency",
            content:
              "Less than 4.7 milliseconds for responsive edge AI workloads.",
          },
          {
            title: "Compute",
            content:
              "16 ARM v8.2 + A78 Hercules cores for efficient processing.",
          },
        ],
      },
      {
        image: "/products/subpage/block-u.2-device-ad.webp",
        heading: "High-Speed AI Processing and Storage for Rugged Environments",
        subDesc:
          '"Energy-Efficient and Secure AI Solution for Real-Time Edge Applications."',
        paragraphs: [
          "The BRYCK Mini is a groundbreaking edge AI platform that seamlessly integrates cutting-edge AI computation with high-speed NVMe storage in a rugged, portable package well-suited for diverse and challenging environments. Offering up to 832 TOPS of inferencing performance alongside 128 TB of storage throughput at 20 GB/s, it enables real-time AI processing with ultra-low latency of less than 4.7 milliseconds. The platform includes powerful ARM cores and dedicated AI accelerators, supporting popular AI frameworks for flexible deployment. Its robust security features, including AES 256-bit encryption and tamper-resistant hardware, safeguard sensitive data at the edge, eliminating risks associated with network-transmitted data.",
        ],
        items: [
          {
            title: "Connectivity",
            content:
              "Supports SFP28/QSFP28 (2x 100Gbe or 8x 25Gbe), RJ45 1Gbe IPMI and Micro USB management console.",
          },
          {
            title: "Portability",
            content:
              "Rugged, shock-resistant, compact (13.5” x 6” x 3”), lightweight (10 lbs).",
          },
          {
            title: "Data Security",
            content:
              "AES 256-bit encryption, tamper-resistant hardware, automated key management.",
          },
        ],
      },
    ],
    hero: {
      title: "Capture and Transport Massive Data Securely at the Edge",
      desc: "BRYCK Mini is a compact, portable storage system engineered for harsh environments, delivering up to 512TB capacity with low power draw and seamless data movement.",
      desc2:
        "Its rugged design supports rapid deployment in mobile and edge scenarios, ensuring reliable storage for high-volume data capture without proprietary constraints.",
      desc3: `BRYCK Mini delivers portable, rugged storage engineered for extreme environments, capturing and transporting data at the edge with low power efficiency and universal compatibility. This compact platform supports seamless integration via standard protocols like NFS, SMB and S3, ensuring reliable access and self-healing protection for mission-critical operations in {{DEFENCE_TEXT}}, aerospace and autonomous systems. With automated encryption and RAID redundancy, it enables safe physical data movement without network dependencies, optimizing deployment in power-limited and denied settings.`,
    },

    sectionTwo: [
      {
        title: `{{DEFENCE_TEXT}} and Government Data Security`,
        desc: `BRYCK Mini excels in secure edge storage for mission-critical operations, providing tamper-resistant encryption and self-healing to protect sensitive data during collection and transport. This fits {{DEFENCE_TEXT}} needs by enabling safe physical movement of large datasets, bypassing network vulnerabilities in denied environments.`,
      },
      {
        title: "Aerospace Flight Data Archiving",
        desc: "Ideal for capturing vast flight-generated data, BRYCK Mini offers expandable capacities from 64TB to 512TB in a lightweight 11 lb unit, facilitating quick offloading and reuse. Its MIL-STD compliance ensures durability under shock and vibration, making it perfect for airborne storage without compromising accessibility.",
      },
      {
        title: "Autonomous Systems Sensor Storage",
        desc: "For vehicles and exploration, BRYCK Mini handles sensor data influx with standard protocols like NFS and S3, supporting RAID configurations for redundancy and fast access. The small form factor suits mobile edges, reducing transport costs while maintaining data integrity in remote operations.",
      },
    ],

    keycapabilities: [
      {
        title: "Ultra-Portable High-Capacity Design",
        desc: "Supports up to 512TB in an 11 lb enclosure, enabling easy physical data transport via standard shipping, far surpassing bulky alternatives in mobility.",
      },
      {
        title: "Rugged Environmental Resilience",
        desc: "Operates from 0°C to 60°C with 35g shock and 4.76G vibration tolerance, meeting MIL-STD-810G for deployment in extreme field conditions unlike fragile rack-mount systems.",
      },
      {
        title: "Self-Healing Data Protection",
        desc: "Includes automated RAID 0/1/5/6 and hardware AES-256 encryption to prevent data loss from failures, ensuring consistency without manual intervention.",
      },
      {
        title: "Universal Protocol Compatibility",
        desc: "Integrates via NFS, SMB, S3 and more, avoiding lock-in and allowing plug-and-play in any IT setup for seamless data access and transfer.",
      },
      {
        title: "Efficient Power Management",
        desc: "Advanced algorithms activate only necessary drives, capping at 260W max while delivering 5+ GB/s throughput, optimizing storage in power-constrained edges.",
      },
    ],
    deploymentReadyPlatforms: [],
  },

  "bryck-cube": {
    category: "Edge Storage",
    to: "/products/edge-storage?tab=bryck-cube",
    image: "/products/white_logo/BRYCK CUBE_Logo.png",
    // logoimage: "/landing/cube-logos.webp",
    logoimage: "/products/white_logo/BRYCK CUBE_Logo.png",
    iscube: true,
    isCubeimage: "/sosa.webp",
    datasheet: "/Tsecond_BRYCK-CUBE_datasheet.pdf",
    description:
      "The Bryck Cube is a high-performance edge AI storage and compute device integrating advanced NVMe SSD storage with AI processing capabilities. It offers ultra-fast data throughput of up to 20 GB/s, supporting up to 512 TB of high-speed NVMe SSD storage. Designed for rugged edge environments, it combines high capacity, low latency and high-speed AI inferencing within a compact, portable design. The Bryck Cube’s advanced data de-duplication technology can multiply effective storage capacity by up to 8 times while ensuring high performance and reliability.",
    accordionData: [
      {
        title: "Storage",
        content: "Up to 256 TB storage",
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
        title: "Dimensions (W x H x D)*",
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
          "28 VDC nominal (22-33 VDC continuous) 200 W 28 VDC power supply compliant to MIL-STD-704F & MIL-STD-1275",
      },
    ],
    sections: [
      {
        image: "/products/subpage/block-image.webp",
        heading: "Next-Generation Edge AI Computing and Storage",
        subDesc: `"Integrated AI Compute and NVMe Storage for Low-Latency Data Processing."`,
        texts: [
          {
            title: "AI Performance",
            content: "Up to 1,664 TOPS delivering ultra-fast AI inferencing.",
          },
          {
            title: "Storage Capacity",
            content: "Supports up to 512 TB NVMe SSD with 20 GB/s throughput",
          },
          {
            title: "Latency",
            content: "Less than 4.7 milliseconds for real-time decision-making",
          },
          {
            title: "Energy Efficiency",
            content: "10.4 TOPS/W, optimized for sustainable edge operations",
          },
        ],
      },
      {
        image: "/products/subpage/block-u.2-device-ad.webp",
        heading:
          "High-Performance, Rugged and Portable Solution for Real-Time AI Processing",
        subDesc:
          '"Secure, Scalable and Energy-Efficient Edge AI Platform for Harsh Environments."',
        paragraphs: [
          "The BRYCK Cube represents a revolution in edge AI computing by seamlessly combining high-performance AI processing with massive, ultra-fast NVMe storage in a rugged, portable form factor. Designed for environments where low latency, high throughput and robust data security are critical, it delivers up to 1,664 TOPS of AI performance alongside storage capacities reaching 512 TB with data throughput peaking at 20 GB/s. This integration allows AI models to access and process data locally, reducing dependency on cloud processing and network bandwidth, thus enabling immediate, real-time insights. Its robust design withstands harsh environmental conditions, while advanced AES 256-bit encryption and tamper-resistant hardware secure sensitive data.",
        ],
        items: [
          {
            title: "Portability",
            content:
              "Rugged, shock-resistant, lightweight (14 lbs), compact size.",
          },
          {
            title: "Security",
            content:
              "AES 256-bit hardware encryption and tamper-resistant design.",
          },
          {
            title: "Connectivity",
            content:
              "Supports PCIe Gen 4.0 with rugged connectors and multi-protocol data access.",
          },
        ],
      },
    ],
    hero: {
      title: "Rugged Edge Storage: 256 TB Unbreakable in the Heat of Battle",
      desc: `Deploy BRYCK CUBE where data demands invincibility. A compact SWaP-4U powerhouse delivering self-healing, encrypted storage for {{DEFENCE_TEXT}} and ground ops in extreme terrains. Bridging what was once fragile between explosive shocks and temperature shifts, it survives and thrives where low-SWaP workloads, mobility and mission-critical agility collide.`,
      desc2: "Compact Rugged Storage Powerhouse for Mission-Critical Edges",
      desc3: `BRYCK CUBE is a small form factor (6.5” × 4” × 11”) unit built for {{DEFENCE_TEXT}} applications, featuring conduction-cooled OpenVPX and CompactPCI compatibility with high native NVMe throughput at 40 GB/s. Ideal for either raw operational loads like ISR, SIGINT and SATCOM or hybrid edge AI pipelines. It operates on variable 22–33 VDC inputs, sustaining operations at 200W at 28V power supply and dimensions of 6.5” × 4” × 11” at 14.8 lbs. It performs from -40°C to 70°C and withstands 40g shocks.`,
    },

    sectionTwo: [
      {
        title: "Unmatched Durability for Airborne Operations",
        desc: "Ideal for propeller aircraft and UAVs, BRYCK CUBE’s MIL-STD-810 compliance and altitude tolerance up to 30,000 feet ensure reliable storage in high-vibration, low-oxygen environments, preventing data loss during dynamic missions.",
      },
      {
        title: "Seamless Integration in Ground Vehicles",
        desc: "Perfect for tactical mobile units, its 10 Gbps networking with 2x 10GbE and 2x 1GbE ports enables real-time data offload and sharing while tamper-resistant hardware safeguards sensitive logistics data against threats.",
      },
      {
        title: "Efficient Power in Denied Environments",
        desc: "Suited for forward-deployed edge storage, the unit’s compliance with MIL-STD-704F and 1275 standards maintains 256 TB capacity on variable 22–33 VDC inputs, supporting sustained operations without grid reliance.",
      },
    ],

    keycapabilities: [
      {
        title: "Extreme Capacity in Minimal Footprint",
        desc: `Delivers up to 256 TB within a compact enclosure, far surpassing standard rugged drives for petabyte-scale needs in space-constrained {{DEFENCE_TEXT}} platforms.`,
      },
      {
        title: "Self-Healing Data Protection",
        desc: "Automatically detects and recovers from corruption or hardware failures, ensuring zero downtime and data availability in harsh, unattended deployments unlike single-drive solutions.",
      },
      {
        title: "Military-Grade Environmental Resilience",
        desc: "Operates at -40°C to 70°C with 40g shock resistance per MIL-STD-810, outperforming commercial storage by maintaining integrity under physical and thermal stress.",
      },
      {
        title: "Advanced Secure Protocols",
        desc: "Supports AES-256-bit hardware encryption with automated key management and tamper resistance, providing superior protection for classified and sensitive operations without built-in safeguards.",
      },
      {
        title: "High-Speed Versatile I/O",
        desc: "Integrates 1GbE and 10GbE MIL-circular connectors and protocols like BRYCKCP/ISR/SIGINT, allowing faster ingestion and export than legacy VFX storage systems limited to slower interfaces.",
      },
    ],

    deploymentReadyPlatforms: [],
  },

  BRYCK: {
    category: "Edge Storage",
    to: "/products/edge-storage?tab=bryck",
    image: "/products/BRYCK_isolated.webp",
    logoimage: "/products/white_logo/BRYCK_Logo.png",
    isCube: false,
    datasheet: "/Tsecond_BRYCK_datasheet.pdf",
    description: `BRYCK is a high-performance edge AI platform developed by Tsecond. It combines powerful AI compute capabilities with ultra-fast NVMe SSD storage in a compact, rugged design optimized for real-time AI processing and data management at the edge. The platform enables low-latency, high-throughput inferencing and storage solutions tailored for mission-critical applications in industries such as smart cities, healthcare, {{DEFENCE_TEXT}}, aerospace and industrial automation.`,
    accordionData: [
      {
        title: "Storage",
        content: "Up to 1 PB",
      },
      {
        title: "Performance",
        content:
          "Up to 40 GB/s local data access throughput, 15 GB/s network data access throughput",
      },
      {
        title: "Connector Interface",
        content:
          "Rugged – high durability connectors capable of PCIe Gen 4.0 signaling",
      },
      {
        title: "Ports",
        content: "2x 10GbE | 2x 1GbE",
      },
      {
        title: "Dimensions (W x H x D)",
        content: '5" x 5.4" x 10"',
      },
      {
        title: "Weight",
        content: "14 lbs",
      },
      {
        title: "Encryption",
        content: "256 Bit, FIPS-140-3",
      },
      {
        title: "Power",
        content: "520 W (Max)",
      },
    ],
    sections: [
      {
        image: "/products/subpage/block-image.webp",
        heading: "Powerful Edge AI with Integrated High-Speed Storage",
        subDesc: `"Seamless AI Compute and NVMe Storage in a Compact Design."`,
        texts: [
          {
            title: "AI Performance",
            content: "Up to 1,664 TOPS and 156,000 FPS.",
          },
          {
            title: "Storage Capacity",
            content: "Up to 512 TB NVMe SSD with 20 GB/s throughput.",
          },
          {
            title: "Latency",
            content: " Less than 4.7 milliseconds for immediate AI response.",
          },
          {
            title: "Energy Efficiency",
            content:
              "10.4 TOPS/W, optimized for power-constrained environments.",
          },
        ],
      },
      {
        image: "/products/subpage/block-u.2-device-ad.webp",
        heading:
          "Rugged and Energy-Efficient Platform for Real-Time AI Processing at the Edge.",
        subDesc:
          '"Designed for Harsh Environments with Advanced Security and Scalability."',
        paragraphs: [
          "The BRYCK Cube is a state-of-the-art edge AI platform delivering an exceptional combination of compute power and ultra-fast, high-capacity NVMe storage within a rugged and compact form factor engineered for harsh environments. Capable of achieving up to 1,664 TOPS of AI performance and operating at frame rates of up to 156,000 FPS with sub-5 millisecond latency, the platform enables real-time AI processing and inferencing directly where data is generated. Its integrated NVMe SSD storage supports up to 512 TB capacity with throughput reaching 20 GB/s, empowered by advanced data de-duplication capabilities to maximize effective storage.",
        ],
        items: [
          {
            title: "Portability",
            content:
              "Extends high-capacity storage to ultra-portable and embedded edge systems.",
          },
          {
            title: "Security",
            content:
              "AES 256-bit hardware encryption, tamper-resistant design, automated key management.",
          },
          {
            title: "Connecitivity",
            content:
              "PCIe Gen 4.0 with support for NFS, SMB, BRYCKCP, SRT, Direct Attached I/O.",
          },
          {
            title: "AI Framework Support",
            content:
              "Compatible with TensorFlow, TensorFlow Lite, Keras, PyTorch, ONNX.",
          },
        ],
      },
    ],
    hero: {
      title: "PETABYTE-CLASS STORAGE, EDGE-READY",
      desc: "Rugged, ultra-portable NVMe storage built for real-time data capture, AI processing and secure mobility from battlefield to cloud.",
      desc2:
        "Up to 1PB capacity. 40 GB/s throughput. Speed big data from the edge to insights with petabyte capability in your palm.",
      desc3: `The BRYCK® Platform is a rugged, portable NVMe storage solution designed for capturing, processing, moving and storing massive datasets at edges, mobile environments and data centers. Available in capacities from 128TB to 1PB, it features a compact form factor weighing just 14 lbs, with PCIe Gen4 support for up to 40 GB/s local throughput and 15 GB/s network access. It includes self-healing software for data protection, AES-256 encryption and compatibility with protocols like NFS, SMB and S3, making it ideal for high-stakes applications in {{DEFENCE_TEXT}} and aerospace.`,
    },
    sectionTwo: [
      {
        title: "Edge Deployment in Harsh Environments",
        desc: `BRYCK excels in {{DEFENCE_TEXT}} and mobile edge scenarios by offering waterproof, shock-resistant portability that withstands temperatures from -40°C to 70°C in storage and operates up to 30,000 feet altitude, enabling reliable data capture and processing where traditional storage fails.`,
      },
      {
        title: "Secure Data Mobility",
        desc: "With automated AES-256 encryption and tamper-resistant hardware, BRYCK facilitates physical data transport via standard shipping, reducing transfer costs and risks for hyperscaler workloads in federal and aerospace settings.",
      },
      {
        title: "Efficient Scalability for High-Density Storage",
        desc: `Data de-duplication expands effective capacity up to 8x, paired with RAID5/6 protection and 1024 read-only snapshots, making it a perfect fit for building resilient data lakes in manufacturing and {{DEFENCE_TEXT}} tech without expansive infrastructure.`,
      },
    ],
    keycapabilities: [
      {
        title: "Ultra-Portable High-Density Design",
        desc: "At the smallest form factor for 1PB-class storage, BRYCK fits in the palm and weighs only 14 pounds, allowing easy deployment in airborne or vehicle-based operations.",
      },
      {
        title: "Blazing-Fast I/O with Onboard Encryption",
        desc: "Delivers 40 GB/s local speeds with hardware-accelerated 256-bit AES encryption, outperforming standard SSDs in encrypted throughput for real-time edge processing.",
      },
      {
        title: "Self-Healing File System",
        desc: "Automatically detects and corrects data corruption with end-to-end consistency, providing superior reliability over conventional storage that requires manual intervention in mission-critical environments.",
      },
      {
        title: "Hot-Pluggable and Versatile Integration",
        desc: "Supports plug-and-play insertion without power cycling and works with existing AMD/Intel servers via PCIe, offering seamless interoperability across UNIX, Windows and Mac systems via multiple protocols.",
      },
      {
        title: "Rugged Tray Systems for Scalable Racks",
        desc: `Tray enables airborne-deployable, vibration-resistant mounting with redundant power and cooling, differentiating it for {{DEFENCE_TEXT}} rack integrations compliant with JSS 55555 standards.`,
      },
    ],
    deploymentReadyPlatforms: [],
  },
};
