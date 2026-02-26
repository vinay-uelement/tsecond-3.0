"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Select from "react-select";
import ReactPaginate from "react-paginate";
import { FaLocationDot, FaUser } from "react-icons/fa6";
import Breadcrumb from "../global/Breadcrumb";
import { fetchPublicCareers } from "@/services/publicCareersService";

// Filter options configuration
const FILTER_OPTIONS = {
  Location: [
    { label: "USA", value: "USA" },
    { label: "India", value: "India" },
  ],
  JobType: [
    { label: "Full Time", value: "Full Time" },
    { label: "Internship", value: "Internship" },
  ],
  WorkType: [
    { label: "Office", value: "office" },
    { label: "Hybrid", value: "Hybrid" },
  ],
  Department: [
    { label: "Sales", value: "Sales" },
    { label: "Marketing", value: "Marketing" },
    { label: "Engineering", value: "Engineering" },
  ],
};

// Pagination configuration
const PAGINATION_CONFIG = {
  itemsPerPage: 8,
  scrollOffset: -80,
  scrollDelay: 200,
};

// Glassmorphism card styles
const GLASSMORPHISM_STYLES = {
  background: "rgba(255, 255, 255, 0.1)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
};

// Country code to location mapping
const COUNTRY_CODE_MAP = {
  IN: "India",
  US: "USA",
  GB: "UK",
};

// Hero Section Component
const HeroSection = ({ breadObj }) => (
  <div
    className="w-full relative transition-colors section-block-breadcrumb container-padding !text-white"
    style={{
      backgroundColor: "#050816",
      backgroundImage: "url('/careers/dashboardnew.svg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}
  >
    <div className="absolute md:top-10 left-1/2 -translate-x-1/2 z-20">
      <Breadcrumb breadObj={breadObj} />
    </div>

    <div className="absolute inset-0 bg-black/50" />

    <div
      className="relative text-center px-6 md:p-20 p-10 w-fit mx-auto rounded-[6px] border border-white/50"
      style={GLASSMORPHISM_STYLES}
    >
      <h1 className="fl2 !text-white">Your Next Career</h1>
      <h2 className="fl2-1 mb-6 !text-white">
        Where AI Meets Real-World Impact
      </h2>
      <p className="md:w-[60%] w-full mx-auto !text-gray-200 fl3">
        At Tsecond, you'll work at the intersection of cutting-edge technology &
        global mission-critical challenges.
      </p>
    </div>
  </div>
);

// About Section Component
const AboutSection = () => (
  <div className="bg-[#EEE] container-padding section-block-padding">
    <h3 className="title title-content-gap">About Tsecond</h3>
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-stretch">
      {/* Image */}
      <div className="flex-1">
        <img
          src="/careers/abouttsecond1.png"
          alt="About Tsecond"
          className="rounded-md w-full h-full object-cover min-h-[200px] 3xl:h-[240px] xl:h-[330px] 2xl:h-[270px] lg:h-[370px]"
        />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between bg-transparent p-2 pl-0 md:p-0">
        <h4 className="fl2 mb-4 lg:mb-10 md:-mt-2 text-left md:!text-left">
          Empowering organizations to act faster, think smarter and operate
          anywhere
        </h4>
        <p className="leading-snug fl3 text-justify">
          We believe the most powerful decisions happen at the edge—where speed,
          resilience and intelligence converge. Whether you're defending
          nations, securing infrastructure, or driving innovation, Tsecond is
          your force multiplier at the tactical edge.
        </p>
      </div>
    </div>
  </div>
);

// Search and Filters Component
const SearchFilters = ({
  searchTerm,
  onSearchChange,
  filters,
  onFilterChange,
}) => (
  <div className="section-block-padding bg-white">
    <div className="container-padding">
      {/* Search Bar */}
      <div className="flex justify-center md:mb-8 mb-4">
        <div className="flex flex-row md:flex-row gap-3">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              <img
                src="/careers/search.svg"
                alt="Search"
                className="w-5 h-auto hidden md:block"
              />
            </span>
            <input
              type="text"
              placeholder="Search for jobs"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="border border-gray-300 rounded-[4px] px-4 md:py-[13px] py-[10px] md:pl-11 md:w-[500px] w-[270px] text-sm placeholder-gray-400 placeholder:md:text-[18px] placeholder:text-[14px] bg-[#EEE] focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="hidden md:block gradient-bg-btn !rounded-[4px] md:py-[13px]">
            Search
          </button>
          <button className="md:hidden block gradient-bg-btn !rounded-[4px] !py-[10px]">
            <img
              src="/careers/searchwhite.svg"
              alt="Search"
              className="w-5 h-auto"
            />
          </button>
        </div>
      </div>

      {/* Filter Dropdowns */}
      <div className="grid grid-cols-2 gap-3 place-content-center place-items-center md:flex md:justify-center md:items-center">
        <div className="w-40">
          <Select
            options={FILTER_OPTIONS.Location}
            placeholder="Location"
            value={filters.Location}
            onChange={(selected) => onFilterChange("Location", selected)}
            isClearable
          />
        </div>
        <div className="w-40">
          <Select
            options={FILTER_OPTIONS.Department}
            placeholder="Department"
            value={filters.Department}
            onChange={(selected) => onFilterChange("Department", selected)}
            isClearable
            isSearchable={false}
          />
        </div>
        <div className="w-40">
          <Select
            options={FILTER_OPTIONS.JobType}
            placeholder="Job Type"
            value={filters.JobType}
            onChange={(selected) => onFilterChange("JobType", selected)}
            isClearable
          />
        </div>
        <div className="w-40">
          <Select
            options={FILTER_OPTIONS.WorkType}
            placeholder="Work Type"
            value={filters.WorkType}
            onChange={(selected) => onFilterChange("WorkType", selected)}
            isClearable
          />
        </div>
      </div>
    </div>
  </div>
);

// Job Card Component
const JobCard = ({ job, currentPage, router }) => (
  <div
    className="bg-white hover:scale-102 transition ease-in-out relative p-8 rounded-[10px] shadow-global hover:shadow-md transition-all ease-in-out duration-500 cursor-pointer"
    onClick={() => {
      router.push(`/careers/details?id=${job.id}&page=${currentPage + 1}`);
    }}
  >
    <div className="inline-block">
      <h3 className="fl3">{job.title}</h3>
      <div className="h-[1.5px] bg-[#232323] w-full mb-5 mt-2 rounded-full" />
    </div>

    {/* Job Info */}
    <div className="flex flex-col gap-4">
      {/* Location */}
      <div className="flex items-start gap-3">
        <FaLocationDot className="md:size-5 size-4 text-gray-700 mt-[2px]" />
        <div className="flex flex-wrap items-center text-[16px] w-full">
          <strong className="!text-gray-500 fl3-1 min-w-[70px] sm:min-w-[90px]">
            Location
          </strong>
          <span className="mx-2">-</span>
          <span className="fl3-1 flex-1 pl-2">{job?.location}</span>
        </div>
      </div>

      {/* Job Type */}
      <div className="flex items-start gap-3 mb-10 md:mb-8">
        <FaUser className="md:size-5 size-4 text-gray-700 mt-[2px]" />
        <div className="flex flex-wrap items-center w-full">
          <strong className="!text-gray-500 fl3-1 min-w-[70px] sm:min-w-[90px]">
            Job Type
          </strong>
          <span className="mx-2">-</span>
          <span className="flex-1 pl-2 fl3-1">{job?.jobType}</span>
        </div>
      </div>
    </div>

    {/* Apply Button */}
    <div className="w-full flex md:justify-end justify-center">
      <button className="card-btn">Apply Now</button>
    </div>
  </div>
);

// Jobs List Section Component
const JobsListSection = ({
  filteredJobs,
  paginatedJobs,
  currentPage,
  pageCount,
  onPageChange,
  router,
  isLoading,
  error,
  onRetry,
}) => (
  <div className="bg-[#EEE] section-block-padding" id="job-section">
    <div className="container-padding">
      {/* Jobs Count */}
      <div className="mb-6">
        <div className="inline-block bg-white rounded-[10px] p-4 w-[220px] fl3-1 text-gray-500">
          {filteredJobs.length} JOBS FOUND
        </div>
      </div>

      {/* Jobs Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {isLoading ? (
          <div className="col-span-full text-center text-gray-500 py-10">
            Loading open positions...
          </div>
        ) : error ? (
          <div className="col-span-full bg-white rounded-[10px] p-8 text-center">
            <p className="text-red-600 mb-4">
              Unable to load careers from Mainstay right now.
            </p>
            <p className="text-gray-600 mb-6">{error}</p>
            <button onClick={onRetry} className="gradient-bg-btn">
              Retry
            </button>
          </div>
        ) : paginatedJobs.length > 0 ? (
          paginatedJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              currentPage={currentPage}
              router={router}
            />
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 py-8">
            No jobs found.
          </div>
        )}
      </div>

      {/* Pagination */}
      {pageCount > 1 && (
        <div className="mt-10 flex justify-center">
          <ReactPaginate
            breakLabel="..."
            nextLabel="›"
            previousLabel="‹"
            onPageChange={onPageChange}
            pageRangeDisplayed={3}
            pageCount={pageCount}
            forcePage={currentPage}
            containerClassName="flex items-center gap-3"
            pageClassName="flex items-center justify-center"
            activeClassName="bg-gradient-to-r from-[#6D28D9] to-[#3B82F6] text-white font-medium shadow rounded-full"
            pageLinkClassName="w-8 h-8 flex items-center justify-center rounded-full hover:text-black border border-transparent hover:bg-gray-300 cursor-pointer transition"
            previousLinkClassName="w-8 h-8 flex items-center justify-center rounded-full text-gray-700 hover:text-black transition cursor-pointer"
            nextLinkClassName="w-8 h-8 flex items-center justify-center rounded-full text-gray-700 hover:text-black transition cursor-pointer"
          />
        </div>
      )}
    </div>
  </div>
);

// Main Careers Component
export default function Careers() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pageFromURL = parseInt(searchParams.get("page")) || 1;

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(pageFromURL - 1);
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    Location: null,
    Department: null,
    JobType: null,
    WorkType: null,
  });

  // Breadcrumb configuration
  const breadObj = {
    home: "/",
    Careers: "/careers",
  };

  // Sync current page with URL
  useEffect(() => {
    setCurrentPage(pageFromURL - 1);
  }, [pageFromURL]);

  // Load jobs from Mainstay public careers endpoint
  useEffect(() => {
    const controller = new AbortController();

    const loadJobs = async () => {
      try {
        setIsLoading(true);
        setError("");
        const careers = await fetchPublicCareers({ signal: controller.signal });
        setJobs(careers);
      } catch (err) {
        if (controller.signal.aborted) return;
        console.error("Failed to fetch careers:", err);
        setError(err instanceof Error ? err.message : "Unknown error");
        setJobs([]);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadJobs();

    return () => controller.abort();
  }, []);

  // Set location filter based on stored country code
  useEffect(() => {
    const storedCountryCode = localStorage.getItem("selectedCountry");
    if (!storedCountryCode) return;

    const locationValue = COUNTRY_CODE_MAP[storedCountryCode];
    if (!locationValue) return;

    const selectedLocation = FILTER_OPTIONS.Location.find(
      (opt) => opt.value === locationValue,
    );

    if (selectedLocation) {
      setFilters((prev) => ({
        ...prev,
        Location: selectedLocation,
      }));
    }
  }, []);

  // Reset to first page when filters or search changes
  useEffect(() => {
    setCurrentPage(0);
  }, [filters, searchTerm]);

  // Filter jobs based on search and filters
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch = job.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesLocation = filters.Location
        ? job.country === filters.Location.value
        : true;

      const matchesDepartment = filters.Department
        ? job.Department === filters.Department.value
        : true;

      const matchesJobType = filters.JobType
        ? job.jobType === filters.JobType.value
        : true;

      const matchesWorkType = filters.WorkType
        ? job.sitting === filters.WorkType.value
        : true;

      return (
        matchesSearch &&
        matchesLocation &&
        matchesDepartment &&
        matchesJobType &&
        matchesWorkType
      );
    });
  }, [searchTerm, filters, jobs]);

  // Pagination logic
  const pageCount = Math.ceil(
    filteredJobs.length / PAGINATION_CONFIG.itemsPerPage,
  );
  const paginatedJobs = filteredJobs.slice(
    currentPage * PAGINATION_CONFIG.itemsPerPage,
    currentPage * PAGINATION_CONFIG.itemsPerPage +
      PAGINATION_CONFIG.itemsPerPage,
  );

  useEffect(() => {
    if (pageCount === 0) {
      setCurrentPage(0);
      return;
    }
    if (currentPage > pageCount - 1) {
      setCurrentPage(pageCount - 1);
    }
  }, [pageCount, currentPage]);

  // Handle page change
  const handlePageClick = (event) => {
    const newPage = event.selected;
    setCurrentPage(newPage);
    router.push(`/careers?page=${newPage + 1}`, { scroll: false });

    setTimeout(() => {
      const jobSection = document.getElementById("job-section");
      if (jobSection) {
        const y =
          jobSection.getBoundingClientRect().top +
          window.pageYOffset +
          PAGINATION_CONFIG.scrollOffset;

        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, PAGINATION_CONFIG.scrollDelay);
  };

  // Handle filter change
  const handleFilterChange = (filterName, value) => {
    setFilters((prev) => ({ ...prev, [filterName]: value }));
  };

  const handleRetry = async () => {
    try {
      setIsLoading(true);
      setError("");
      const careers = await fetchPublicCareers();
      setJobs(careers);
    } catch (err) {
      console.error("Retry failed:", err);
      setError(err instanceof Error ? err.message : "Unknown error");
      setJobs([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <HeroSection breadObj={breadObj} />
      <AboutSection />
      <SearchFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        filters={filters}
        onFilterChange={handleFilterChange}
      />
      <JobsListSection
        filteredJobs={filteredJobs}
        paginatedJobs={paginatedJobs}
        currentPage={currentPage}
        pageCount={pageCount}
        onPageChange={handlePageClick}
        router={router}
        isLoading={isLoading}
        error={error}
        onRetry={handleRetry}
      />
    </div>
  );
}
