import "./App.css";
import { useState } from "react";
import SearchControls from "./components/SearchControls";
import SearchSection from "./components/SearchSection";
import FavouritesSection from "./components/FavouritesSection";

function App() {
  const [query, setQuery] = useState("");
  const [mediaType, setMediaType] = useState("all");
  const [results, setResults] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">iTunes App</h1>

      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

      <SearchControls
        query={query}
        setQuery={setQuery}
        mediaType={mediaType}
        setMediaType={setMediaType}
        setResults={setResults}
        setLoading={setLoading}
        setErrorMessage={setErrorMessage}
      />

      <SearchSection results={results} loading={loading} />

      <FavouritesSection favourites={favourites} />
    </div>
  );
}

export default App;
