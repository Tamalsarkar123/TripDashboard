

import React, { useMemo, useState } from "react";

import { trips } from "../../data/trips.js";

import SearchFilter from "../pages/Search.jsx";
import TripTable from "../pages/TripTable.jsx";
import TripModal from "../pages/TripModal.jsx";

const App = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [selectedTrip, setSelectedTrip] = useState(null);

  
  const filteredTrips = useMemo(() => {
    return trips.filter((trip) => {
      const matchesSearch = trip.passenger
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        status === "All" || trip.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  
  const finishedTrips = trips.filter(
    (trip) => trip.status === "Finished"
  ).length;

  const activeTrips = trips.filter(
    (trip) => trip.status === "Active"
  ).length;

  const totalAmount = trips.reduce(
    (total, trip) => total + trip.amount,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100">
      
    
      <header className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
            Trip History Dashboard
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View and manage your trip history
          </p>
        </div>
      </header>

      
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        
        
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Total Trips
            </p>

            <h2 className="mt-2 text-2xl font-bold text-gray-800">
              {trips.length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Finished Trips
            </p>

            <h2 className="mt-2 text-2xl font-bold text-green-600">
              {finishedTrips}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Active Trips
            </p>

            <h2 className="mt-2 text-2xl font-bold text-yellow-600">
              {activeTrips}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Total Amount
            </p>

            <h2 className="mt-2 text-2xl font-bold text-blue-600">
              ₹{totalAmount}
            </h2>
          </div>
        </div>

  
        <SearchFilter
          search={search}
          setSearch={setSearch}
          status={status}
          setStatus={setStatus}
        />

  
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">
            Trip Records
          </h2>

          <span className="text-sm text-gray-500">
            {filteredTrips.length} records
          </span>
        </div>

      
        <TripTable
          trips={filteredTrips}
          onTripClick={setSelectedTrip}
        />
      </main>


      <TripModal
        trip={selectedTrip}
        onClose={() => setSelectedTrip(null)}
      />
    </div>
  );
};

export default App;