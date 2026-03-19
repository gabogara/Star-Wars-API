import { useState } from "react";
import * as catService from "./services/catService.js";

const App = () => {
  const [cat, setCat] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await catService.index();
      console.log("Data:", data[0]);
      setCat(data[0]);
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>MeowDiscover</h1>
      <h3>Find Your Next Favorite Cat</h3>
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
};

export default App;
