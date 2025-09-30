import React from "react";

const Filter = ({ filters, setFilters }) => {
  return (
    <div className="flex gap-4 mb-6 flex-wrap">
      <input
        type="text"
        placeholder="Genre (Action, Drama, Comedy)"
        value={filters.genre}
        onChange={(e) => setFilters({ ...filters, genre: e.target.value })}
        className="p-2 border rounded shadow focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />
      <input
        type="text"
        placeholder="Year (e.g., 2020)"
        value={filters.year}
        onChange={(e) => setFilters({ ...filters, year: e.target.value })}
        className="p-2 border rounded shadow focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />
      <input
        type="number"
        min="1"
        max="5"
        placeholder="Rating (1-5)"
        value={filters.rating}
        onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
        className="p-2 border rounded shadow focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />
    </div>
  );
};

export default Filter;
