import AlbumCard from "./AlbumCard";

function FavouritesSection({ favourites, onRemoveFavourite }) {
  return (
    <div className="mb-4">
      <h2>Favourites</h2>
      {favourites.length === 0 && <p>No favourites yet</p>}

      {favourites.map((album, index) => (
        <AlbumCard
        key={index}
        album={album}
        isFavourite={true}
        onRemoveFavourite={onRemoveFavourite}
        />
        ))}

    </div>
  );
}

export default FavouritesSection;
