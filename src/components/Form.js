import React, { useState } from "react";

function Form({ setTrip }) {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState(1);

  const generateAITrip = () => {
    const ideas = [
      "Explore landmarks",
      "Try local food",
      "Visit museums",
      "Enjoy nightlife",
      "Shopping",
      "Adventure activities"
    ];

    let itinerary = [];

    for (let i = 0; i < days; i++) {
      let random = ideas[Math.floor(Math.random() * ideas.length)];
      itinerary.push(`Day ${i + 1}: ${random} in ${destination}`);
    }

    const tripData = { destination, days, itinerary };

    localStorage.setItem("trip", JSON.stringify(tripData));
    setTrip(tripData);
  };

  return (
    <div className="bg-white p-6 rounded shadow">
      <input
        placeholder="Destination"
        className="border p-2 m-2"
        onChange={(e) => setDestination(e.target.value)}
      />

      <input
        type="number"
        className="border p-2 m-2"
        min="1"
        onChange={(e) => setDays(e.target.value)}
      />

      <button
        onClick={generateAITrip}
        className="bg-blue-500 text-white px-4 py-2"
      >
        Generate Trip
      </button>
    </div>
  );
}

export default Form;