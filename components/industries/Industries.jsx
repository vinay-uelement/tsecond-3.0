"use client";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import IndustriesContent from "@/components/industries/IndustriesContent";
import IndustriesIntro from "@/components/industries/IndustriesIntro";
import UseCases from "@/components/industries/UseCases";
import IndustriesHero from "@/components/industries/IndustriesHero";
import { industriesData } from "@/data/industries";
import { processProductData } from "@/utils/textProcessor";

const Industries = () => {
  const { id } = useParams();
  const [processedIndustry, setProcessedIndustry] = useState(null);

  // Get the industry data
  const selectedIndustry = industriesData[id];

  // Process the industry data on client-side for defenceText
  useEffect(() => {
    if (selectedIndustry) {
      const processed = processProductData(selectedIndustry);
      setProcessedIndustry(processed);
    }
  }, [selectedIndustry]);

  // Loading state
  if (!selectedIndustry) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Industry not found</p>
      </div>
    );
  }

  if (!processedIndustry) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Loading...</p>
      </div>
    );
  }

  const breadObj = {
    home: "/",
    industries: "/industries",
    [processedIndustry.title]: `/industries/${processedIndustry.id}`,
  };

  return (
    <main className="flex flex-col">
      <IndustriesHero
        title={processedIndustry.title}
        subtitle={processedIndustry.subtitle}
        imageSrc={processedIndustry.heroImage}
        features={processedIndustry.features}
        showBreadcrumb={true}
        breadObj={breadObj}
      />

      <IndustriesIntro
        title={processedIndustry.intro.title}
        subtitle={processedIndustry.intro.subtitle}
        description={processedIndustry.intro.description}
        imageSrc={processedIndustry.intro.image}
        features={processedIndustry.intro.features}
      />

      <IndustriesContent
        sectionHeading={processedIndustry.heading}
        title={processedIndustry.content.title}
        description={processedIndustry.content.description}
        imageSrc={processedIndustry.content.image}
        iswhitepaper={processedIndustry.iswhitepaper}
      />

      {processedIndustry.useCases && (
        <UseCases cases={processedIndustry.useCases} />
      )}
    </main>
  );
};

export default Industries;
