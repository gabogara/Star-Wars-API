

const RandomCat = ( {fetchData , cat, loading }) => {
  return (
    <div>
      {cat && (
        <>
          <img src={cat.url} alt="Aleatory Cat" width={400} />
          {cat.breeds[0] && (
            <div>
              <h2>{cat.breeds[0].name}</h2>
              <p>🌍 {cat.breeds[0].origin}</p>
              <p>😸 {cat.breeds[0].temperament}</p>
            </div>
          )}
        </>
      )}

      <button onClick={fetchData} disabled={loading}>
        {loading ? "Loading cat" : " Discover Cat 🔀"}
      </button>
    </div>
  );
}

export default RandomCat