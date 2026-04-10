import React from "react";

function Itinerary({ trip }) {
  return (
    <div className="mt-5 bg-white p-5 rounded shadow">
      <h2 className="text-xl font-bold">
        Trip to {trip.destination}
      </h2>

      {trip.itinerary.map((day, index) => (
        <p key={index} className="mt-2">
          {day}
        </p>
      ))}
    </div>
  );
}

export default Itinerary;