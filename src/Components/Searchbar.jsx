import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";

function SearchBar({ events = [], onSearch }) {
  const [searchText, setSearchText] = useState("");

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchText(value);

    const filtered = events.filter((event) =>
      event.name.toLowerCase().includes(value.toLowerCase())
    );

    if (onSearch) {
      onSearch(filtered);
    }
  };

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-8">

          <div className="input-group shadow">

            <span className="input-group-text bg-danger text-white">
              <FaSearch />
            </span>

            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Search Movies, Events, Sports..."
              value={searchText}
              onChange={handleSearch}
            />

            <button className="btn btn-danger">
              Search
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

export default SearchBar;