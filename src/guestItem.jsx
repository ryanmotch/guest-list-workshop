

function GuestItem({ guest, onSelect }) {
  return (
    <li
      onClick={() => onSelect(guest)}
      style={{ cursor: "pointer", marginBottom: "10px" }}
    >
      <strong>{guest.name}</strong>
    </li>
  );
}

export default GuestItem;