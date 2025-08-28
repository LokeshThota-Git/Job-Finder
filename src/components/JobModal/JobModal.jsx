import React from "react";
import s from "./JobModal.module.css";

/**
 * JobModal Component
 * Displays detailed job information in a modal overlay
 */
const JobModal = ({ job, isOpen, onClose }) => {
  if (!isOpen || !job) return null;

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
      month: "long",
      year: "numeric",
    });
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={s.jobOverlay} onClick={handleOverlayClick}>
      <div className={s.jobContainer}>
        <div className={s.jobHeader}>
          <div className={s.jobSection}>
            <h2 className={s.jobTitle}>{job.title}</h2>
            <p className={s.jobCompany}>{job.company?.display_name}</p>
          </div>
          <button onClick={onClose} className={s.jobClosing}>
            ✕
          </button>
        </div>

        <div className={s.jobContent}>
          <div className={s.jobDetails}>
            <div className={s.detailItem}>
              <span className={s.detailIcon}>📍</span>
              <div className={s.detailContent}>
                <strong>Location</strong>
                <p>{job.location?.display_name}</p>
              </div>
            </div>

            <div className={s.detailItem}>
              <span className={s.detailIcon}>💰</span>
              <div className={s.detailContent}>
                <strong>Salary</strong>
                <p>{formatSalary(job.salary_min, job.salary_max)}</p>
              </div>
            </div>

            <div className={s.detailItem}>
              <span className={s.detailIcon}>📅</span>
              <div className={s.detailContent}>
                <strong>Posted</strong>
                <p>{formatDate(job.created)}</p>
              </div>
            </div>

            <div className={s.detailItem}>
              <span className={s.detailIcon}>🏷️</span>
              <div className={s.detailContent}>
                <strong>Category</strong>
                <p>{job.category?.label || "Not specified"}</p>
              </div>
            </div>
          </div>

          <div className={s.jobDescription}>
            <h3>Job Description</h3>
            <div
              className={s.descriptionContent}
              dangerouslySetInnerHTML={{
                __html: job.description || "No description available",
              }}
            />
          </div>

          <div className={s.jobActions}>
            <a
              href={job.redirect_url}
              target="_blank"
              rel="noopener noreferrer"
              className={s.applyButton}
            >
              Apply Now on {job.company?.display_name || "Company Site"}
            </a>
            <button onClick={onClose} className={s.closeButton}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobModal;
