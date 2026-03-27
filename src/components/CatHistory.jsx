import "./CatHistory.css";

const CatHistory = ({ cats }) => {
  if (cats.length === 0) return null;
  return (
    <div className="cat-history">
      <h3>CatHistory</h3>
      <ul className="cat-history_grid">
        {cats.map((cat) => {
          const breed = cat.breeds?.[0];
          return (
            <li key={cat.id} className="cat-history_card">
              <img src={cat.url} alt={cat?.name} width={100} />
              <p className="cat-history_breed">
                {breed?.name ?? "Unknown Breed Name"}
              </p>
              <p>🌍 {breed?.origin ?? "Unknown origin"}</p>
              <p>😸 {breed?.temperament ?? "Unknown temperament"}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default CatHistory;
