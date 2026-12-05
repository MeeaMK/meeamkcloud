interface Favourite {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  lifespan?: string;
}

interface Props {
  favourites: Favourite[];
  onRemove: (id: string) => void;
  isLoggedIn: boolean;
}

function Favourites({
  favourites,
  onRemove,
  isLoggedIn
}: Props) {
  if (!isLoggedIn) {
    return (
      <main className="page">
        <h1>My favourites</h1>
        <p>Please log in to view your favourite breeds.</p>
      </main>
    );
  }

  return (
    <main className="page">
      <h1>My favourite breeds</h1>

      {favourites.length === 0 ? (
        <p>You haven't saved any favourite breeds yet.</p>
      ) : (
        <div className="breed-grid">
          {favourites.map((dog) => (
            <article className="breed-card" key={dog.id}>
              <img src={dog.imageUrl} alt={dog.name} />

              <div className="breed-card-content">
                <h2>{dog.name}</h2>
                <p>{dog.description}</p>
                <p>{dog.lifespan}</p>

                <button
                  onClick={() => onRemove(dog.id)}
                >
                  Remove from favourites
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

export default Favourites;