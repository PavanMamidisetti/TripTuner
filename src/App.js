import React, { useState } from "react";
import Form from "./components/Form";
import Itinerary from "./components/Itinerary";

function App() {
  useEffect(() => {
  const saved = JSON.parse(localStorage.getItem("trip"));
  if (saved) setTrip(saved);
}, []);
  const [trip, setTrip] = useState(null);

  return (
    <div className="min-h-screen bg-blue-100 p-6 text-center">
      <h1 className="text-3xl font-bold mb-5">🌍 Trip Tuner</h1>

      <Form setTrip={setTrip} />

      {trip && <Itinerary trip={trip} />}
    </div>
  );
}

export default App;