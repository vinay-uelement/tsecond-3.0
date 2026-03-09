"use client";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import IndustriesContent from "@/components/industries/IndustriesContent";
import IndustriesIntro from "@/components/industries/IndustriesIntro";
import UseCases from "@/components/industries/UseCases";
import IndustriesHero from "@/components/industries/IndustriesHero";
import { industryService } from "@/services/industryService";
import { transformIndustryData } from "@/utils/industryDataTransformer";
import { processProductData } from "@/utils/textProcessor";

// Static fallback (optional - remove if not needed)
import { industriesData } from "@/data/industries";

const Industries = () => {
  const { id } = useParams(); // id = slug e.g. "defence", "aerospace"
  const [industry, setIndustry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const load = async () => {
      try {
        setLoading(true);
        const raw = await industryService.getIndustryBySlug(id);
        const transformed = transformIndustryData(raw);
        // Keep processProductData for {{DEFENCE_TEXT}} replacements
        const processed = processProductData(transformed);
        setIndustry(processed);
      } catch (err) {
        console.error("Industry fetch failed, trying fallback:", err.message);
        // Fallback to static data if API fails
        const fallback = industriesData[id];
        if (fallback) {
          setIndustry(processProductData(fallback));
        } else {
          setError("Industry not found");
        }
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Loading...</p>
      </div>
    );

  if (error || !industry)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">{error || "Industry not found"}</p>
      </div>
    );

  const breadObj = {
    home: "/",
    industries: "/industries",
    [industry.title]: `/industries/${id}`,
  };

  return (
    <main className="flex flex-col">
      <IndustriesHero
        title={industry.title}
        subtitle={industry.subtitle}
        imageSrc={industry.heroImage}
        features={industry.features}
        showBreadcrumb={true}
        breadObj={breadObj}
      />

      <IndustriesIntro
        title={industry.intro.title}
        subtitle={industry.intro.subtitle}
        description={industry.intro.description}
        imageSrc={industry.intro.image}
        features={industry.intro.features}
      />

      <IndustriesContent
        sectionHeading={industry.heading}
        title={industry.content.title}
        description={industry.content.description}
        imageSrc={industry.content.image}
        iswhitepaper={industry.iswhitepaper}
      />

      {industry.useCases?.length > 0 && <UseCases cases={industry.useCases} />}
    </main>
  );
};

export default Industries;
