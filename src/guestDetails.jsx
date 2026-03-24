

function GuestDetails({ guest, onClose }) {
  if (!guest) return <p>Click a guest to see more info</p>;

  return (
    <div>
      <h2>Guest Details</h2>
      <h3>{guest.name}</h3>
      <p><strong>Email:</strong> {guest.email}</p>
      <p><strong>Phone:</strong> {guest.phone}</p>
      <p><strong>Bio:</strong> {guest.bio}</p>
      <p><strong>Job:</strong> {guest.job}</p>
      
     

      <button onClick={onClose}>Close</button>
    </div>
  );
}

export default GuestDetails;