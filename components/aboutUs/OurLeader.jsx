"use client";

import { useState, useEffect } from "react";
import { getTeamsByCountry } from "./teamData";
import { useCountry } from "@/utils/CountryContext";
import LeadershipModal from "./LeadershipModal";

export default function OurLeaders() {
  const [teams, setTeams] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { country } = useCountry();

  // Update teams whenever country changes
  useEffect(() => {
    const countryTeams = getTeamsByCountry(country);
    setTeams(countryTeams);
  }, [country]);

  return (
    <div className="w-full">
      {/* Section Header */}
      <div className="text-center">
        <div className="title-content-gap">
          <h2 className="fl1 mb-2 gradient-text w-fit mx-auto">
            Tsecond Leadership
          </h2>
          <h3 className="fl2">Driving Innovation. Shaping the Future.</h3>
        </div>

        <div className="rounded-[8px] bg-white p-6 md:p-10">
          <p className="fl4 leading-relaxed mx-auto">
            Tsecond's leadership team combines decades of expertise with a bold
            vision for AI-driven transformation to push boundaries, spark
            collaboration, and deliver resilient solutions at the Edge. Their
            commitment to innovation, mentorship, and excellence drives our
            mission to empower industries worldwide.
          </p>

          <div className="flex w-full justify-center mt-6">
            <button
              onClick={() => setIsModalOpen(true)}
              className="card-btn text-black! border-black! hover:text-white!"
            >
              See Our Leadership
            </button>
          </div>
        </div>
      </div>

      {/* Leadership Modal */}
      <LeadershipModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        teams={teams}
        country={country}
      />
    </div>
  );
}
