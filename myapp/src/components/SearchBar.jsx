import React from "react";

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="mb-4">
      <input
        type="text"
        placeholder="Search movies..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full p-2 border rounded shadow focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />
    </div>
  );
};

export default SearchBar;
