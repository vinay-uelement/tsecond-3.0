"use client";
import { useParams } from "next/navigation";
import IndustriesContent from "@/components/industries/IndustriesContent";
import IndustriesIntro from "@/components/industries/IndustriesIntro";
import UseCases from "@/components/industries/UseCases";
import IndustriesHero from "@/components/industries/IndustriesHero";
import { defenceText } from "@/utils/localize";

const Industries = () => {
  const { id } = useParams();

  const Industries = [
    {
      id: "media-entertainment",
      title: "Media & Entertainment",
      subtitle: "Empowering National Security with Intelligent data solutions",
      heroImage: "/industries/media-banner.webp",
      features: [
        "Ultra-fast media ingest",
        "Content delivery acceleration",
        "AI-based video analytics",
      ],
      heading: "Move Petabytes. Accelerate Insights",
      iswhitepaper: true,
      content: {
        title: "Transforming the Media Landscape",
        description:
          "Our Media & Entertainment solutions enable studios, broadcasters and streaming providers to move massive video libraries at lightning speed. With AI-powered analytics and cloud-ready infrastructure, we help reduce latency, optimize distribution and deliver immersive experiences to audiences worldwide.",
        image: "/industries/media-image-1.webp",
      },
      intro: {
        title: "Next-Generation Media Production Tools",
        subtitle:
          "Accelerating creativity with AI-powered workflows and real-time content processing",
        description:
          "Unlock the full potential of your media content with lightning-fast ingestion, real-time AI-powered analytics and intelligent delivery pipelines. Our platform ensures smooth collaboration across production, post-production and distribution, enabling studios and broadcasters to reduce latency, optimize content delivery and deliver immersive, personalized experiences to audiences worldwide. From automated metadata tagging to content-aware optimization, every stage of your media workflow becomes faster, smarter and more efficient.",
        image: "/industries/vegas-sphere.webp",
        features: [
          {
            title: "Ultra-High-Resolution Support",
            description:
              "Process 8K, HDR and high frame rate content with real-time performance",
          },
          {
            title: "AI-Enhanced Workflows",
            description:
              "Automated editing, color correction and content analysis with GPU acceleration",
          },
          {
            title: "Portable Production",
            description:
              "Compact, lightweight systems for on-location shoots and mobile production units",
          },
          {
            title: "Massive Storage Capacity",
            description:
              "Petabyte-scale storage in portable form factors for large-scale production",
          },
        ],
      },
      useCases: [
        {
          title: "On-Site Video Editing & Rendering",
          description:
            "Deploy BRYCK AI nodes at production sites to process and render high-resolution footage instantly without relying on cloud bandwidth.",
          points: [
            "Instant on-site rendering",
            "Reduced upload dependency",
            "Supports 4K/8K workflows",
          ],
        },
        {
          title: "Live Event Broadcast Optimization",
          description:
            "Streamline live event production with real-time encoding, edge-level analytics and faster content distribution.",
          points: [
            "Low-latency encoding",
            "Edge CDN integration",
            "Real-time performance insights",
          ],
        },
        {
          title: "Archival Storage and Retrieval",
          description:
            "Manage massive media archives with BRYCK storage nodes that ensure fast retrieval and secure long-term preservation.",
          points: [
            "Scalable local storage",
            "AI-based tagging and retrieval",
            "Secure data integrity",
          ],
        },
      ],
    },
    {
      id: "enterprise",
      title: "Enterprise",
      subtitle: "Empowering National Security with Intelligent data solutions",
      heroImage: "/industries/enterprise-banner.webp",
      features: [
        "Hybrid cloud data acceleration",
        "Secure data movement",
        "AI/ML workflows at scale",
      ],
      heading: "Empowering Enterprise Workflows",
      iswhitepaper: false,
      content: {
        title: "Future-Ready Enterprise Solutions",
        description:
          "Enterprises face the challenge of managing ever-growing datasets across on-premises, edge and cloud. Our solutions provide secure, high-performance data movement and AI-driven insights that empower enterprises to stay competitive, compliant and innovative in the digital-first era.",
        image: "/industries/enterprise1.webp",
      },
      intro: {
        title: "Enterprise-Grade Edge AI and Storage",
        subtitle:
          "Driving innovation with scalable infrastructure and intelligent data operations",
        description:
          "Streamline data operations and AI workflows across your enterprise. With hybrid cloud support and secure infrastructure, your teams can innovate faster while ensuring compliance and performance at scale. Enhance collaboration, accelerate insights and drive competitive advantage with intelligent, data-driven solutions.",
        image: "/industries/enterprise.webp",
        features: [
          {
            title: "Instant Deployment",
            description:
              "Plug-and-play integration with existing infrastructure for immediate capacity expansion",
          },
          {
            title: "Massive Scalability",
            description:
              "Scale from terabytes to petabytes with modular, composable architecture",
          },
          {
            title: "Cost Optimization",
            description:
              "Reduce data center costs with edge processing and 8x data de-duplication",
          },
          {
            title: "Zero Downtime",
            description:
              "Self-healing storage systems with automatic error correction and hot-swap capability",
          },
        ],
      },
      useCases: [
        {
          title: "Edge Data Center Expansion",
          description:
            "Rapidly expand storage capacity at edge locations without expensive infrastructure upgrades, supporting distributed computing initiatives.",
          points: [
            "Rapid expansion",
            "Cost effective",
            "Distributed computing",
          ],
        },
        {
          title: "AI Workload Acceleration",
          description:
            "Deploy AI processing closer to data sources, reducing latency and bandwidth costs for machine learning and analytics workloads.",
          points: [
            "Reduced latency",
            "Lower bandwidth costs",
            "Edge processing",
          ],
        },
        {
          title: "Disaster Recovery & Backup",
          description:
            "Portable, ruggedized storage for secure data backup and rapid disaster recovery scenarios with physical data transport.",
          points: ["Secure backup", "Rapid recovery", "Physical portability"],
        },
      ],
    },
    {
      id: "federal-defence",
      title: `Federal & ${defenceText({ capitalize: true })}`,
      subtitle: "Empowering National Security with Intelligent data solutions",
      heroImage: "/industries/aircraft.svg",
      features: [
        "Mission-critical data resiliency",
        "Secure edge storage",
        "Tactical AI inferencing",
      ],
      heading: "Secure, Reliable, Mission-Critical",
      iswhitepaper: false,
      content: {
        title: `${defenceText({ capitalize: true })}-Grade Data Solutions`,
        description: `In high-stakes environments, data integrity and speed are paramount. Our Federal & ${defenceText()} solutions provide military-grade security, reliable storage and AI-powered decision support directly at the edge. Designed to withstand harsh environments, our platforms ensure uninterrupted mission success.`,
        image: "/industries/fnd3.webp",
      },
      intro: {
        title: `Mission-Critical Edge AI for ${defenceText()} operations`,
        subtitle:
          "Ensuring tactical superiority with real-time intelligence in contested environments",
        description: `Deliver critical intelligence and operational data securely to the edge. Tsecond's ${defenceText()}-grade platforms ensure reliability, speed and tactical AI support in the most demanding environments. Safeguard sensitive data, accelerate mission decision-making and maintain operational superiority under extreme conditions.`,
        image: "/industries/fnd3.svg",
        features: [
          {
            title: "Air-Gapped Security",
            description:
              "Complete data isolation for classified operations with zero network dependencies",
          },
          {
            title: "Tactical Mobility",
            description:
              "Lightweight, portable systems for forward operating bases and mobile command posts",
          },
          {
            title: "Real-Time Intelligence",
            description:
              "Sub-5ms latency AI processing for time-critical decision making",
          },
          {
            title: "Military Standards",
            description:
              "Full MIL-STD compliance for extreme operational conditions",
          },
        ],
      },
      useCases: [
        {
          title: "Forward Operating Base Intelligence",
          description:
            "Deploy BRYCK AI at remote bases to process surveillance data, identify threats and generate actionable intelligence without relying on satellite connectivity.",
          points: [
            "Zero network dependency",
            "Real-time threat detection",
            "Classified data processing",
          ],
        },
        {
          title: "Naval Operations Command Center",
          description:
            "Shipboard BRYCK AI Mini provides real-time maritime domain awareness, processing sonar, radar and communication intercepts for tactical advantage.",
          points: [
            "Maritime domain awareness",
            "Multi-sensor fusion",
            "Tactical decision support",
          ],
        },
        {
          title: "Airborne ISR Processing",
          description:
            "BRYCK Cube integrated into aircraft for real-time image analysis, target recognition and mission-critical data processing at altitude.",
          points: [
            "Real-time image analysis",
            "Target recognition",
            "Mission-critical processing",
          ],
        },
      ],
    },
    {
      id: "manufacturing",
      title: "Manufacturing",
      subtitle: "Empowering National Security with Intelligent data solutions",
      heroImage: "/industries/manufacturing-hero.webp",
      features: [
        "Smart factory IoT integration",
        "Real-time process optimization",
        "AI defect detection",
      ],
      heading: "Smarter Factories, Faster Decisions",
      iswhitepaper: false,
      content: {
        title: "Industrial Transformation with Data",
        description:
          "Manufacturers are leveraging AI and IoT to improve efficiency, safety and sustainability. Our Manufacturing solutions provide high-performance edge data systems that enable predictive maintenance, real-time analytics and seamless integration between factory floors and cloud systems.",
        image: "/industries/pharma-manufacturing.webp",
      },
      intro: {
        title: "Smart Manufacturing with Edge AI",
        subtitle:
          "Transforming Industry 4.0 with real-time insights and intelligent automation",
        description:
          "Capture, process and analyze production data in real-time. Our manufacturing solutions provide secure, low-latency insights for factory automation, quality control and predictive maintenance. Enable real-time defect detection, optimize production throughput and maintain operational security with robust, high-performance edge computing platforms.",
        image: "/industries/manufacturing.webp",
        features: [
          {
            title: "Real-Time Quality Control",
            description:
              "AI-powered visual inspection and defect detection with sub-millisecond response times",
          },
          {
            title: "Predictive Maintenance",
            description:
              "Machine learning models process sensor data to predict failures before they occur",
          },
          {
            title: "Production Optimization",
            description:
              "Real-time analytics optimize production lines and reduce waste through intelligent automation",
          },
          {
            title: "Secure Operations",
            description:
              "Air-gapped systems protect intellectual property and maintain operational security",
          },
        ],
      },
      useCases: [
        {
          title: "Predictive Maintenance at the Edge",
          description:
            "Leverage BRYCK AI to monitor machine health in real-time, detect anomalies and predict equipment failures before they cause downtime.",
          points: [
            "Real-time vibration and temperature analytics",
            "Predictive failure alerts",
            "Reduced maintenance costs",
          ],
        },
        {
          title: "Quality Control Automation",
          description:
            "Use on-device vision AI to detect product defects instantly on assembly lines, improving output quality and reducing rework.",
          points: [
            "AI-powered visual inspection",
            "Immediate feedback loop",
            "Consistent product quality",
          ],
        },
        {
          title: "Factory Energy Optimization",
          description:
            "Monitor and optimize energy consumption across production units, reducing power waste and ensuring sustainable operations.",
          points: [
            "Real-time power monitoring",
            "Smart load balancing",
            "Reduced operational costs",
          ],
        },
      ],
    },
    {
      id: "aerospace",
      title: "Aerospace",
      subtitle: "Empowering National Security with Intelligent data solutions",
      heroImage: "/industries/aerohero.webp",
      features: [
        "In-flight sensor data logging",
        "UAV onboard AI inferencing",
        "Satellite payload data handling",
      ],
      heading: "High-Performance Data & AI at the Edge",
      iswhitepaper: false,
      content: {
        title: "Next-Gen Aerospace Data Systems",
        description:
          "Our aerospace solutions leverage high-performance platforms to deliver real-time data processing, secure storage and low-latency analytics onboard aircraft, satellites and UAVs. Built for extreme conditions, these systems support mission-critical operations and accelerate decision-making at the edge.",
        image: "/industries/aserospace-1.webp",
      },
      intro: {
        title: "Advanced Data Solutions for Aerospace Innovation",
        subtitle:
          "Powering autonomous flight and space operations with onboard intelligence",
        description:
          "Capture, process and analyze flight and satellite data in real-time. Our aerospace solutions provide secure, low-latency insights for UAVs, aircraft and satellite operations. Enable predictive maintenance, enhance situational awareness and streamline mission-critical workflows with robust, high-performance edge computing platforms.",
        image: "/industries/aero2.webp",
        features: [
          {
            title: "Extreme Environment Operation",
            description:
              "Certified for operation from -40°C to 85°C with shock and vibration resistance",
          },
          {
            title: "Massive Data Capture",
            description:
              "Petabyte-scale storage for flight test data, sensor telemetry and mission recordings",
          },
          {
            title: "Real-Time Processing",
            description:
              "On-board AI analysis for autonomous systems and real-time decision making",
          },
          {
            title: "Compact Form Factor",
            description:
              "Space and weight optimized designs for aircraft and spacecraft integration",
          },
        ],
      },
      useCases: [
        {
          title: "Flight Test Data Collection",
          description:
            "Capture and process massive amounts of flight test data in real-time, enabling immediate analysis and reducing test cycle times.",
          points: [
            "Real-time data processing",
            "Reduced test cycles",
            "Immediate insights",
          ],
        },
        {
          title: "Satellite Ground Operations",
          description:
            "Process satellite imagery and telemetry data at ground stations with AI-enhanced analysis for rapid mission insights.",
          points: [
            "AI-enhanced analysis",
            "Rapid processing",
            "Mission insights",
          ],
        },
        {
          title: "Autonomous Aircraft Systems",
          description:
            "Embedded BRYCK systems provide autonomous aircraft with real-time environmental processing and navigation intelligence.",
          points: [
            "Autonomous operation",
            "Environmental processing",
            "Navigation intelligence",
          ],
        },
      ],
    },
    {
      id: "energy",
      title: "Energy",
      subtitle: "Empowering National Security with Intelligent data solutions",
      heroImage: "/industries/energynew.webp",
      features: [
        "Real-time monitoring of grid infrastructure",
        "AI-driven predictive maintenance",
        "Secure data management for energy operations",
      ],
      heading: "Smarter Energy with EdgeAI",
      iswhitepaper: false,
      content: {
        title: "Transforming Energy with Edge Intelligence",
        description:
          "Our energy solutions provide rugged, high-performance EdgeAI platforms that enable predictive maintenance, grid optimization and secure operations. By bringing intelligence directly to the source, energy providers can reduce downtime, improve efficiency and ensure resilient infrastructure.",
        image: "/industries/energy3.webp",
      },
      intro: {
        title: "Intelligent Energy Infrastructure",
        subtitle:
          "Optimizing grid reliability and renewable integration with predictive analytics",
        description:
          "Monitor and optimize your energy infrastructure in real-time. Our EdgeAI solutions provide predictive insights, secure data handling and smarter operations for modern energy networks. Reduce operational costs, prevent unplanned outages and ensure resilient grid performance with advanced analytics and AI-driven decision support.",
        image: "/industries/energy12.webp",
        features: [
          {
            title: "Grid Optimization",
            description:
              "Real-time analysis of power grid data for optimal energy distribution and fault detection",
          },
          {
            title: "Predictive Analytics",
            description:
              "Machine learning models predict equipment failures and optimize maintenance schedules",
          },
          {
            title: "Remote Operations",
            description:
              "Ruggedized systems for harsh environments including offshore platforms and remote facilities",
          },
          {
            title: "Renewable Integration",
            description:
              "AI optimization for solar, wind and other renewable energy source management",
          },
        ],
      },
      useCases: [
        {
          title: "Smart Grid Edge Intelligence",
          description:
            "Enable local AI-driven decision making for grid stability, load balancing and fault detection even in disconnected environments.",
          points: [
            "Edge AI for local decision-making",
            "Faster outage detection",
            "Improved grid resilience",
          ],
        },
        {
          title: "Renewable Site Monitoring",
          description:
            "Deploy BRYCK AI at solar and wind farms to analyze performance metrics, detect anomalies and optimize energy yield.",
          points: [
            "Predictive anomaly detection",
            "Remote site monitoring",
            "Performance optimization",
          ],
        },
        {
          title: "Oil & Gas Infrastructure Safety",
          description:
            "Process sensor and camera data at remote oil rigs or pipelines to detect leaks, monitor operations and trigger emergency alerts.",
          points: [
            "Leak and hazard detection",
            "Real-time monitoring",
            "Enhanced operational safety",
          ],
        },
      ],
    },
  ];

  const IndustriesIndex = Industries.findIndex((s) => s.id === id);
  const selectedIndustry = Industries[IndustriesIndex];

  const breadObj = {
    home: "/",
    industries: "/industries",
    [selectedIndustry?.title]: `/industries/${selectedIndustry?.id}`,
  };

  return (
    <main className=" flex flex-col">
      <IndustriesHero
        title={selectedIndustry.title}
        subtitle={selectedIndustry?.subtitle}
        imageSrc={selectedIndustry.heroImage}
        features={selectedIndustry.features}
        showBreadcrumb={true}
        breadObj={breadObj}
      />

      <IndustriesIntro
        title={selectedIndustry.intro.title}
        subtitle={selectedIndustry.intro.subtitle}
        description={selectedIndustry.intro.description}
        imageSrc={selectedIndustry.intro.image}
        features={selectedIndustry.intro.features}
      />

      <IndustriesContent
        sectionHeading={selectedIndustry.heading}
        title={selectedIndustry.content.title}
        description={selectedIndustry.content.description}
        imageSrc={selectedIndustry.content.image}
        iswhitepaper={selectedIndustry.iswhitepaper}
      />

      {selectedIndustry.useCases && (
        <UseCases cases={selectedIndustry.useCases} />
      )}
    </main>
  );
};

export default Industries;
