import "./App.css";
import { useEffect, useState } from "react";
import SearchControls from "./components/SearchControls";
import SearchSection from "./components/SearchSection";
import FavouritesSection from "./components/FavouritesSection";
import { getToken } from "./api/api";

function App() {
  const [query, setQuery] = useState("");
  const [mediaType, setMediaType] = useState("all");
  const [results, setResults] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [token, setToken] = useState("");
  const [tokenError, setTokenError] = useState("");

function addToFavourites(album) {
  const exists = favourites.some(
    (fav) => fav.albumName === album.albumName && fav.artistName === album.artistName
  );

  if (!exists) {
    setFavourites([...favourites, album]);
  }
}

function removeFromFavourites(album) {
  const updated = favourites.filter(
    (fav) => !(fav.albumName === album.albumName && fav.artistName === album.artistName)
  );
  setFavourites(updated);
}


  useEffect(() => {
    async function fetchToken() {
      try {
        const jwtToken = await getToken();
        setToken(jwtToken);
      } catch (error) {
        setTokenError("Could not get token from backend");
      }
    }

    fetchToken();
  }, []);

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">iTunes App</h1>
      {token && <div className="alert alert-success">Token received</div>}
      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

      <SearchControls
        query={query}
        setQuery={setQuery}
        mediaType={mediaType}
        setMediaType={setMediaType}
        setResults={setResults}
        setLoading={setLoading}
        setErrorMessage={setErrorMessage}
         token={token}
      />

      <SearchSection
      results={results}
      loading={loading}
      favourites={favourites}
      onAddFavourite={addToFavourites}
      onRemoveFavourite={removeFromFavourites}
      />

      <FavouritesSection
      favourites={favourites}
      onRemoveFavourite={removeFromFavourites}
/>


    </div>
  );
}

export default App;
