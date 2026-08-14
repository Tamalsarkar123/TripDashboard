import React from "react";

const TripTable = ({ trips, onTripClick }) => {

  const getStatusStyle = (status) => {
    if (status === "Finished") {
      return "bg-green-100 text-green-700";
    }

    if (status === "Active") {
      return "bg-yellow-100 text-yellow-700";
    }

    return "bg-red-100 text-red-700";
  };

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm">
      

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                Trip ID
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                Passenger
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                Driver
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                Distance
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                Status
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                Amount
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                Date
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {trips.map((trip) => (
              <tr
                key={trip.id}
                onClick={() => onTripClick(trip)}
                className="cursor-pointer transition hover:bg-gray-50"
              >
                <td className="px-6 py-4 font-medium text-blue-600">
                  {trip.id}
                </td>

                <td className="px-6 py-4 text-gray-800">
                  {trip.passenger}
                </td>

                <td className="px-6 py-4 text-gray-600">
                  {trip.driver}
                </td>

                <td className="px-6 py-4 text-gray-600">
                  {trip.distance}
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                      trip.status
                    )}`}
                  >
                    {trip.status}
                  </span>
                </td>

                <td className="px-6 py-4 font-medium text-gray-800">
                  ₹{trip.amount}
                </td>

                <td className="px-6 py-4 text-gray-600">
                  {trip.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      
      <div className="space-y-3 p-3 md:hidden">
        {trips.map((trip) => (
          <div
            key={trip.id}
            onClick={() => onTripClick(trip)}
            className="cursor-pointer rounded-lg border border-gray-200 p-4 transition hover:bg-gray-50"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-semibold text-blue-600">
                {trip.id}
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                  trip.status
                )}`}
              >
                {trip.status}
              </span>
            </div>

            <h3 className="font-semibold text-gray-800">
              {trip.passenger}
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Driver: {trip.driver}
            </p>

            <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-gray-400">Distance</span>
                <p className="font-medium">{trip.distance}</p>
              </div>

              <div>
                <span className="text-gray-400">Amount</span>
                <p className="font-medium">₹{trip.amount}</p>
              </div>

              <div>
                <span className="text-gray-400">Date</span>
                <p className="font-medium">{trip.date}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {trips.length === 0 && (
        <div className="p-10 text-center text-gray-500">
          No trips found.
        </div>
      )}
    </div>
  );
};

export default TripTable;