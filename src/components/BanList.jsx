const BanList = ({ bannedBreeds, onBan }) => {
  if (bannedBreeds.length === 0) return <p>No banned attributes yet</p>;

  return (
    <div>
      <h3>Ban List 🚫</h3>
      {bannedBreeds.map((item) => (
        <span
          key={item}
          onClick={() => onBan(item)}
          style={{ cursor: "pointer", marginRight: 8 }}
        >
          ❌ {item}
        </span>
      ))}
    </div>
  );
};

export default BanList;
