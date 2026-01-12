import { searchAlbums } from "../api/api";

function SearchControls({
  query,
  setQuery,
  mediaType,
  setMediaType,
  setResults,
  setLoading,
  setErrorMessage,
  token
}) {

  async function handleSubmit(e) {
  e.preventDefault();

  if (!query) {
    setErrorMessage("Please enter a search term.");
    return;
  }

  if (!token) {
    setErrorMessage("Token not ready. Please refresh the page.");
    return;
  }

  setErrorMessage("");
  setLoading(true);

  try {
    const albums = await searchAlbums(query, mediaType, token);
    setResults(albums);
  } catch (error) {
    console.log(error);
    setErrorMessage("Search failed. Please try again.");
  } finally {
    setLoading(false);
  }
}


  return (
    <form onSubmit={handleSubmit} className="row g-2 align-items-center mb-4">
      <div className="col-12 col-md-6">
        <input
          type="text"
          className="form-control"
          placeholder="Search iTunes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="col-12 col-md-3">
        <select
          className="form-select"
          value={mediaType}
          onChange={(e) => setMediaType(e.target.value)}
        >
          <option value="all">All</option>
          <option value="music">Music</option>
          <option value="movie">Movie</option>
          <option value="podcast">Podcast</option>
          <option value="audiobook">Audiobook</option>
          <option value="shortFilm">Short Film</option>
          <option value="tvShow">TV Show</option>
          <option value="software">Software</option>
          <option value="ebook">eBook</option>
        </select>
      </div>

      <div className="col-12 col-md-3">
        <button type="submit" className="btn btn-primary w-100">
          Search
        </button>
      </div>
    </form>
  );
}

export default SearchControls;
