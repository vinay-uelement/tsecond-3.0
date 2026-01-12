import Industries from "@/components/Industries/Industries";


const industriesData = {
    "federal-defence": {
        title: "Federal & Defence  | Tsecond",
        description:
            "Mission-critical compute, storage and AI systems for defense and federal operations. Built for DDIL and air-gapped environments.",
        image: "https://tsecond.ai/landing/fnd3.jpg",
        url: "https://tsecond.ai/industries/federal-defence",
    },
    enterprise: {
        title: "Enterprise  | Tsecond",
        description:
            "Enterprise-grade data infrastructure and AI platforms for modern organizations, enabling scalability, security and innovation.",
        image: "https://tsecond.ai/industries/enterprise1.jpg",
        url: "https://tsecond.ai/industries/enterprise",
    },
    "media-entertainment": {
        title: "Media & Entertainment  | Tsecond",
        description:
            "High-performance data and AI systems powering post-production, real-time rendering and content delivery workflows.",
        image: "https://tsecond.ai/industries/media-banner2.jpeg",
        url: "https://tsecond.ai/industries/media-entertainment",
    },
    aerospace: {
        title: "Aerospace  | Tsecond",
        description:
            "Ruggedized computing and AI storage systems designed for aerospace missions, autonomy and extreme reliability.",
        image: "https://tsecond.ai/industries/aerohero.jpg",
        url: "https://tsecond.ai/industries/aerospace",
    },
    manufacturing: {
        title: "Manufacturing  | Tsecond",
        description:
            "Edge AI and industrial data infrastructure enabling smart factories, predictive analytics and secure automation.",
        image: "https://tsecond.ai/images/manufacturing-hero.png",
        url: "https://tsecond.ai/industries/manufacturing",
    },
    energy: {
        title: "Energy | Tsecond",
        description:
            "AI-driven and edge computing solutions powering energy, oil and utility sectors with real-time intelligence and resilience.",
        image: "https://tsecond.ai/industries/energy3.jpg",
        url: "https://tsecond.ai/industries/energy",
    },
};


export default function Page({ params }) {
    return (
        <Industries />
    );
}