import { useEffect, useState } from "react";
import {
  getDogBreeds,
  getBreedImage,
  type DogBreed
} from "../services/dogApi";

interface Props {
  favourites: string[];
  onToggleFavourite: (breed: DogBreed) => void;
  isLoggedIn: boolean;
}

function Breeds({
  favourites,
  onToggleFavourite,
  isLoggedIn
}: Props) {
  const [dogs, setDogs] = useState<DogBreed[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getDogBreeds()
      .then(setDogs)
      .catch(() => setError("Could not load dog breeds."))
      .finally(() => setLoading(false));
  }, []);

  const filteredDogs = dogs.filter((dog) =>
    dog.attributes.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) {
    return <p>Loading dog breeds...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <main className="breed-page">
      <h1>Explore dog breeds</h1>

      <p>
        Discover different dog breeds and learn about
        their characteristics.
      </p>

      <input
        className="breed-search"
        type="search"
        placeholder="Search for a dog breed..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Search dog breeds"
      />

      <p>{filteredDogs.length} breeds found</p>

      <div className="breed-grid">
        {filteredDogs.map((dog) => {
          const saved = favourites.includes(dog.id);

          return (
            <article className="breed-card" key={dog.id}>
              <img
                src={getBreedImage(dog.id)}
                alt={dog.attributes.name}
                loading="lazy"
              />

              <div className="breed-card-content">
                <h2>{dog.attributes.name}</h2>

                <p>
                  {dog.attributes.description}
                </p>

                {dog.attributes.life && (
                  <p>
                    Lifespan: {dog.attributes.life.min}–
                    {dog.attributes.life.max} years
                  </p>
                )}

                {dog.attributes.origin?.country && (
                  <p>
                    Origin: {dog.attributes.origin.country}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => onToggleFavourite(dog)}
                  disabled={!isLoggedIn}
                  title={
                    isLoggedIn
                      ? "Save to favourites"
                      : "Login to save favourites"
                  }
                >
                  {saved ? "♥ Remove favourite" : "♡ Add to favourites"}
                </button>

                {!isLoggedIn && (
                  <small>Login to save this breed.</small>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {filteredDogs.length === 0 && (
        <p>No breeds found. Try another search.</p>
      )}
    </main>
  );
}

export default Breeds;