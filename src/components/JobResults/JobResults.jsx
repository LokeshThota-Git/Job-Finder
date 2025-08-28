import React from "react";
import s from "./JobResults.module.css";

/**
 * JobResults Component
 * Displays search results with job listings and pagination
 */
const JobResults = ({
  jobs,
  totalJobs,
  currentPage,
  onPageChange,
  onJobClick,
  isLoading,
  error,
}) => {
  if (error) {
    return (
      <div className={s.errorContainer}>
        <div className={s.errorMessage}>
          <h3>⚠️ Error</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className={s.loadingContainer}>
        <div className={s.loadingSpinner}></div>
        <p>Searching for jobs...</p>
      </div>
    );
  }

  if (!jobs || jobs.length === 0) {
    return (
      <div className={s.noResults}>
        <h3>No jobs found</h3>
        <p>Try adjusting your search criteria or location.</p>
      </div>
    );
  }

  const formatSalary = (salaryMin, salaryMax) => {
    if (!salaryMin && !salaryMax) return "Salary not specified";
    if (salaryMin && salaryMax) {
      return `£${salaryMin.toLocaleString()} - £${salaryMax.toLocaleString()}`;
    }
    return salaryMin
      ? `£${salaryMin.toLocaleString()}+`
      : `Up to £${salaryMax.toLocaleString()}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const truncateDescription = (description, maxLength = 200) => {
    if (!description) return "No description available";
    return description.length > maxLength
      ? description.substring(0, maxLength) + "..."
      : description;
  };

  return (
    <div className={s.jobResultsContainer}>
      <div className={s.resultsHeader}>
        <h2>Job Results</h2>
        <p className={s.resultsCount}>
          Found {totalJobs?.toLocaleString()} jobs
        </p>
      </div>

      <div className={s.jobList}>
        {jobs.map((job, index) => (
          <div
            key={job.id || index}
            className={s.jobCard}
            onClick={() => onJobClick(job)}
          >
            <div className={s.jobHeader}>
              <h3 className={s.jobTitle}>
                <span className={s.jobLink}>{job.title}</span>
              </h3>
              <div className={s.jobCompany}>{job.company?.display_name}</div>
            </div>

            <div className={s.jobDetails}>
              <div className={s.jobLocation}>
                📍 {job.location?.display_name}
              </div>
              <div className={s.jobSalary}>
                💰 {formatSalary(job.salary_min, job.salary_max)}
              </div>
              <div className={s.jobDate}>
                📅 Posted: {formatDate(job.created)}
              </div>
            </div>

            <div className={s.jobDescription}>
              <p>{truncateDescription(job.description)}</p>
            </div>

            <div className={s.jobFooter}>
              <div className={s.jobCategory}>{job.category?.label}</div>
              <div className={s.jobActions}>
                <button
                  className={s.viewDetailsButton}
                  onClick={(e) => {
                    e.stopPropagation();
                    onJobClick(job);
                  }}
                >
                  View Details
                </button>
                <a
                  href={job.redirect_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={s.applyButton}
                  onClick={(e) => e.stopPropagation()}
                >
                  Apply Now
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className={s.pagination}>
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className={s.paginationButton}
        >
          Previous
        </button>
        <span className={s.pageInfo}>Page {currentPage}</span>
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={jobs.length < 20}
          className={s.paginationButton}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default JobResults;
