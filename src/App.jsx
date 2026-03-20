import { useState } from "react";
import * as catService from "./services/catService.js";
import RandomCat from "./components/RandomCat.jsx";
import CatHistory from "./components/CatHistory.jsx";

const App = () => {
  const [cat, setCat] = useState(null);
  const [loading, setLoading] = useState(false);
  const [cats, setCats] = useState([]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await catService.index();
      console.log("Data:", data[0]);
      setCat(data[0]);
      setCats((prev) => [...prev, data[0]]);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>MeowDiscover</h1>
      <h3>Find Your Next Favorite Cat</h3>
      <RandomCat cat={cat} fetchData={fetchData} loading={loading} />
      <CatHistory cats={cats} />
    </div>
  );
};

export default App;
