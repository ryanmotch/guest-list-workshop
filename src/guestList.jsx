
import GuestItem from "./guestItem";

function GuestList({ guests, onSelect }) {
  console.log(guests)
  return (
    <div>
      <h2>Guest List</h2>
      <ul>
        {guests.data.map((guest) => (
          <GuestItem key={guest.id} guest={guest} onSelect={onSelect} />
        ))}
      </ul>
    </div>
  );
}

export default GuestList;
