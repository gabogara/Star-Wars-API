import "./RandomCat.css";

const RandomCat = ({ fetchData, cat, loading, onBan }) => {
  const breed = cat?.breeds?.[0];
  return (
    <div className="random-cat">
      {cat && (
        <>
          <img src={cat.url} alt="Aleatory Cat" className="random-cat_img" />
          {breed && (
            <div className="random-cat_info">
              <h2 className="clickable" onClick={() => onBan(breed.name)}>
                {cat.breeds[0].name}
              </h2>
              <p className="clickable" onClick={() => onBan(breed.origin)}>
                🌍 {cat.breeds[0].origin}
              </p>
              <p className="clickable" onClick={() => onBan(breed.temperament)}>
                😸 {breed.temperament}
              </p>
            </div>
          )}
        </>
      )}

      <button onClick={fetchData} disabled={loading}>
        {loading ? "Loading cat" : " Discover Cat 🔀"}
      </button>
    </div>
  );
};

export default RandomCat;
