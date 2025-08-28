import React, { useState } from "react";
import s from "./SearchForm.module.css";
import { RiResetRightFill } from "react-icons/ri";
import { GrPowerReset } from "react-icons/gr";

/**
 * SearchForm Component
 * Handles job search input with keyword, location, and country filters
 */
const SearchForm = ({ onSearch, onReset, isLoading }) => {
  const [searchData, setSearchData] = useState({
    what: "",
    where: "",
    country: "00",
  });
  const [hover, setHover] = useState(false);

  // Country options for the dropdown
  const countries = [
    { code: "00", name: "Select Country" },
    { code: "gb", name: "United Kingdom" },
    { code: "us", name: "United States" },
    { code: "ca", name: "Canada" },
    { code: "au", name: "Australia" },
    { code: "de", name: "Germany" },
    { code: "fr", name: "France" },
    { code: "nl", name: "Netherlands" },
    { code: "za", name: "South Africa" },
    { code: "in", name: "India" },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchData);
  };

  const clearSearchForm = () => {
    setSearchData({
      what: "",
      where: "",
      country: "00",
    });
    // Call the reset handler to clear job results
    if (onReset) {
      onReset();
    }
  };

  return (
    <div className={s.container}>
      <h1>Job Finder</h1>
      <p className={s.subtitle}>Find your next opportunity with ease</p>

      <form onSubmit={handleSubmit} className={s.searchForm}>
        <div className={s.formRow}>
          <div className={s.formGroup}>
            <label htmlFor="what">Job Title or Keywords</label>
            <input
              type="text"
              id="what"
              name="what"
              value={searchData.what}
              onChange={handleInputChange}
              placeholder="e.g. Software Developer, Marketing Manager"
              className={s.formInput}
            />
          </div>

          <div className={s.formGroup}>
            <label htmlFor="where">Location/City</label>
            <input
              type="text"
              id="where"
              name="where"
              value={searchData.where}
              onChange={handleInputChange}
              placeholder="e.g. London, New York, Remote"
              className={s.formInput}
            />
          </div>
        </div>

        <div className={s.formRow}>
          <div className={s.formGroup}>
            <label htmlFor="country">Country</label>
            <select
              id="country"
              name="country"
              value={searchData.country}
              onChange={handleInputChange}
              className={s.formSelect}
            >
              {countries.map((country) => (
                <option key={country.code} value={country.code}>
                  {country.name}
                </option>
              ))}
            </select>
          </div>

          <div className={s.formGroup}>
            <button
              type="submit"
              className={s.searchButton}
              disabled={isLoading}
            >
              {isLoading ? "Searching..." : "Search Jobs"}
            </button>
          </div>
        </div>
        <div className={s.formResetGroup}>
          <button
            type="button"
            onClick={clearSearchForm}
            className={s.resetButton}
            disabled={isLoading}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            {hover ? (
              <GrPowerReset className={s.resetIcon} />
            ) : (
              <RiResetRightFill className={s.resetIcon} />
            )}
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchForm;
