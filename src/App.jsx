import { useEffect, useState } from "react";
import GuestList from "./guestList";
import GuestDetails from "./guestDetails";

function App() {
  const [guests, setGuests] = useState([]);
  const [selectedGuest, setSelectedGuest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://fsa-crud-2aa9294fe819.herokuapp.com/api/2109-CPU-RM-alpha/guests") 
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setGuests(data.payload ?? data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading guests...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ display: "flex", gap: "40px" }}>
      <GuestList guests={guests} onSelect={setSelectedGuest} />
      <GuestDetails guest={selectedGuest} onClose={() => setSelectedGuest(null)} />
    </div>
  );
}

export default App;