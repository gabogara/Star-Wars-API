import "./BanList.css";

const BanList = ({ bannedBreeds, onBan }) => {
  if (bannedBreeds.length === 0)
    return <p className="ban-list_empty">No banned attributes yet</p>;

  return (
    <div className="ban-list">
      <h3>Ban List 🚫</h3>
      <p>Select an attribute in your listing to ban it</p>
      <div className="ban-list_items">
        {bannedBreeds.map((item) => (
          <span key={item} onClick={() => onBan(item)} className="ban-list_tag">
            ❌ {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default BanList;
