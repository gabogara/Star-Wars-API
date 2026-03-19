const BASE_URL = import.meta.env.VITE_CAT_API_URL;
const API_KEY = import.meta.env.VITE_CAT_API_KEY;

const headers = {
  "x-api-key": API_KEY,
  "Content-Type": "application/json",
};

const index = async () => {
  try {
    const res = await fetch(`${BASE_URL}/images/search?limit=1&has_breeds=1`, {
      headers,
    });
    return res.json();
  } catch (error) {
    console.log(error);
  }
};

export { index };

