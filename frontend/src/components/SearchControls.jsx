function SearchControls({
  query,
  setQuery,
  mediaType,
  setMediaType,
  setResults,
  setLoading,
  setErrorMessage
}) {
  function handleSubmit(e) {
    e.preventDefault();

    // Phase 4 only: simulate "search" without API
    setErrorMessage("");
    setLoading(true);

    // fake results to test rendering rules
    setTimeout(() => {
      setResults([
        {
          albumName: "Example Album",
          artistName: "Example Artist",
          coverImage: "https://via.placeholder.com/100",
          releaseDate: "2020-01-01T00:00:00Z"
        }
      ]);
      setLoading(false);
    }, 500);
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
