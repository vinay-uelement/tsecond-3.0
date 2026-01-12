export const driveProducts = {
  "drive-bryck-block": {
    category: "Drive",
    to: "/products/drive?tab=drive-bryck-block",
    image: "/products/block-image.webp",
    logoimage: "/products/white_logo/BRYCK Block_Logo.png",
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

  "drive-bryck-ai-block": {
    category: "Drive",
    to: "/products/drive?tab=drive-bryck-ai-block",
    image: "/products/ai-drive-front.webp",
    logoimage: "/products/white_logo/AI_Drive_Logo.png",
    isAi: true,
    datasheet: "/Tsecond_AI_Drive_datasheet.pdf",
    description: `Tsecond's AI Drive is a comprehensive solution designed to address the challenges of data capture, processing and movement in edge environments. While the term "AI Drive" isn't explicitly mentioned on Tsecond's website, their suite of products collectively embodies the concept of integrating AI capabilities directly at the edge.`,
    accordionData: [
      {
        title: "Storage Capacity",
        content: "64 TB, 128 TB",
      },
      {
        title: "Form Factor",
        content: "U.2",
      },
      {
        title: "Interface",
        content: "NVMe PCIe",
      },
      {
        title: "Dimensions (WxHxT)",
        content: '2.75 x 3.95 x 0.60"',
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
        title: "Non-Operating Temperature",
        content: "-40°C to 70°C",
      },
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
          "BRYCK Block is designed to provide a consistent, secure and highly scalable storage experience across a wide range of platforms and infrastructures. Its architecture ensures that whether deployed on-premises, at the edge, or within hybrid cloud environments, users can rely on predictable performance and robust data integrity.",
          "With plug-and-play U.2 compatibility, BRYCK Block allows for seamless integration into existing enterprise-grade servers, eliminating the need for complex configurations or specialized hardware. This compatibility ensures that organizations can quickly scale their storage solutions without disruption to ongoing operations.",
          "Moreover, BRYCK Block delivers edge-grade resilience, offering reliable protection against power fluctuations, temperature variations and other environmental challenges commonly encountered in edge deployments. This makes it an ideal choice for enterprises seeking a storage solution that is both durable and flexible, capable of supporting mission-critical applications while maintaining peak performance.",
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
    ],
    deploymentReadyPlatforms: [
      {
        title: "AI at the Edge",
        desc: "160 TOPS of onboard compute for real-time analytics, object detection and autonomous decision-making",
      },
      {
        title: "Massive Local Storage in U.2 form factor",
        desc: "64TB of fault-tolerant NVMe, field-repairable and scalable to petabyte-class systems",
      },
    ],
  },
};
