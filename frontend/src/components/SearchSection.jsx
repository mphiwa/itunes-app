import AlbumCard from "./AlbumCard";

function SearchSection({
  results,
  loading,
  favourites,
  onAddFavourite,
  onRemoveFavourite
}) {
  return (
    <div className="mb-4">
      <h2>Search Results</h2>

      {loading && <p>still Loading</p>}

      {!loading && results.length === 0 && <p>No results yet</p>}

      {!loading &&
        results.map((album, index) => {
          const isFavourite = favourites.some(
            (fav) =>
              fav.albumName === album.albumName &&
              fav.artistName === album.artistName
          );

          return (
            <AlbumCard
              key={index}
              album={album}
              isFavourite={isFavourite}
              onAddFavourite={onAddFavourite}
              onRemoveFavourite={onRemoveFavourite}
            />
          );
        })}
    </div>
  );
}

export default SearchSection;


