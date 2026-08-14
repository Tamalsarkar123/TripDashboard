import React from "react";

const Search = ({
  search,
  setSearch,
  status,
  setStatus,
}) => {
  return (
    <div className="mb-6 flex flex-col gap-4 rounded-xl bg-white p-4 shadow-sm sm:flex-row">
      

      <div className="flex-1">
        <label className="mb-1 block text-sm font-medium text-gray-600">
          Search Passenger
        </label>

        <input
          type="text"
          placeholder="Search by passenger name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div className="w-full sm:w-52">
        <label className="mb-1 block text-sm font-medium text-gray-600">
          Status
        </label>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        >
          <option value="All">All Status</option>
          <option value="Finished">Finished</option>
          <option value="Active">Active</option>
          <option value="Aborted">Aborted</option>
        </select>
      </div>
    </div>
  );
};

export default Search;