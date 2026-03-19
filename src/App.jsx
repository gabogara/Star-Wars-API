import * as catService from "./services/catService.js";

const App = () => {
  const fetchData = async () => {
    const data = await catService.index();
    console.log("Data:", data);
  };
  return (
    <>
      <h1>MeowDiscover</h1>
      <h3>Find Your Next Favorite Cat</h3>
      <button onClick={fetchData}>Discover Cat</button>
    </>
  );
};

export default App;
