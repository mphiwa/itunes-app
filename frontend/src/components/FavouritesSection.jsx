function FavouritesSection({ favourites }) {
  return (
    <div className="mb-4">
      <h2>Favourites</h2>

      {favourites.length === 0 && <p>No favourites yet</p>}
    </div>
  );
}

export default FavouritesSection;
