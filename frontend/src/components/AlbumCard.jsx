function AlbumCard({ album }) {
  const release = album.releaseDate ? album.releaseDate.slice(0, 10) : "";

  return (
    <div className="card mb-3">
      <div className="row g-0 align-items-center">
        <div className="col-auto p-2">
          <img src={album.coverImage} alt="Album cover" />
        </div>

        <div className="col">
          <div className="card-body">
            <h5 className="card-title mb-1">{album.albumName}</h5>
            <p className="card-text mb-1">{album.artistName}</p>
            <p className="card-text text-muted">Released: {release}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AlbumCard;
