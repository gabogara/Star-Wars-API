import { useState } from "react";
import "./App.css";
import * as catService from "./services/catService.js";
import RandomCat from "./components/RandomCat.jsx";
import CatHistory from "./components/CatHistory.jsx";
import BanList from "./components/BanList.jsx";

const App = () => {
  const [cat, setCat] = useState(null);
  const [loading, setLoading] = useState(false);
  const [cats, setCats] = useState([]);
  const [bannedBreeds, setBannedBreeds] = useState([]);

  const handleBan = (value) => {
    setBannedBreeds((prev) => {
      if (prev.includes(value)) return prev;
      return [...prev, value];
    });
  };
  const handleUnban = (value) => {
    setBannedBreeds((prev) => prev.filter((item) => item !== value));
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      let newCat = null;
      let validCat = false;

      while (!validCat) {
        const data = await catService.index();
        newCat = data[0];
        const breed = newCat.breeds?.[0];
         if (!breed) continue;

        const isBanned =
          breed &&
          (bannedBreeds.includes(breed.name) ||
            bannedBreeds.includes(breed.origin) ||
            bannedBreeds.includes(breed.temperament));

        if (!isBanned) {
          validCat = true;
        }
      }

      setCat(newCat);
      setCats((prev) => [...prev, newCat]);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>MeowDiscover</h1>
        <p>Find Your Next Favorite Cat</p>
      </header>
      <RandomCat
        cat={cat}
        fetchData={fetchData}
        loading={loading}
        onBan={handleBan}
      />
      <BanList bannedBreeds={bannedBreeds} onBan={handleUnban} />
      <CatHistory cats={cats} />
    </div>
  );
};

export default App;
