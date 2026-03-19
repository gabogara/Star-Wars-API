import { useState } from "react";
import * as catService from "./services/catService.js";
import RandomCat from "./components/RandomCat.jsx";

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
      <RandomCat cat={cat} fetchData={fetchData} loading={loading} />
    </div>
  );
};

export default App;
