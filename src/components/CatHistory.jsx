const CatHistory = ({ cats }) => {
  if (cats.length === 0) return null;
  return (
    <div>
      CatHistory
      <ul>
        {cats.map((cat) => {
          return (
            <li key={cat.id}>
              <img src={cat.url} alt={cat.breeds[0]?.name} width={100} />
              <p>{cat.breeds[0]?.name ?? "Unknown breed"}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default CatHistory;
