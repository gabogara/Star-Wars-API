const RandomCat = ({ fetchData, cat, loading, onBan }) => {
  return (
    <div>
      {cat && (
        <>
          <img src={cat.url} alt="Aleatory Cat" width={400} />
          {cat.breeds?.[0] && (
            <div>
              <h2
                onClick={() => onBan(cat.breeds[0].name)}
                style={{ cursor: "pointer" }}
              >
                Name: {cat.breeds[0].name}
              </h2>
              <p
                onClick={() => onBan(cat.breeds[0].origin)}
                style={{ cursor: "pointer" }}
              >
                🌍 {cat.breeds[0].origin}
              </p>
              <p
                onClick={() => onBan(cat.breeds[0].temperament)}
                style={{ cursor: "pointer" }}
              >
                😸 {cat.breeds[0].temperament}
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
