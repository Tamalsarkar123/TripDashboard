import React from "react";

const TripModal = ({ trip, onClose }) => {
  if (!trip) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Trip Details
            </h2>

            <p className="text-sm text-gray-500">
              {trip.id}
            </p>
          </div>

          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
          >
            ×
          </button>
        </div>

    
        <div className="space-y-4">
          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">Passenger</span>
            <span className="font-medium">{trip.passenger}</span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">Driver</span>
            <span className="font-medium">{trip.driver}</span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">Pickup</span>
            <span className="font-medium">{trip.pickup}</span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">Drop</span>
            <span className="font-medium">{trip.drop}</span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">Distance</span>
            <span className="font-medium">{trip.distance}</span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">Duration</span>
            <span className="font-medium">{trip.duration}</span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">Amount</span>
            <span className="font-semibold text-blue-600">
              ₹{trip.amount}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Date</span>
            <span className="font-medium">{trip.date}</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full rounded-lg bg-blue-600 py-2.5 font-medium text-white transition hover:bg-blue-700"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default TripModal;