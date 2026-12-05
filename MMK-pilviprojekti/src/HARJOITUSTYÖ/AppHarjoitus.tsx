import { useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";

import { auth, logout } from "../authService";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Breeds from "./pages/Breeds";
import Favourites from "./pages/Favourites";
import Login from "./pages/Login";

import {
  getFavourites,
  saveFavourite,
  removeFavourite
} from "./services/favouritesService";

import type { Favourite } from "./services/favouritesService";
import type { DogBreed } from "./services/dogApi";

import "./Harkka.css";

function AppHarjoitus() {
  const [user, setUser] = useState<User | null>(null);
  const [page, setPage] = useState("Home");
  const [favourites, setFavourites] = useState<Favourite[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      getFavourites(user.uid)
        .then((data) => setFavourites(data))
        .catch((error) => console.error(error));
    } else {
      setFavourites([]);
    }
  }, [user]);

  async function toggleFavourite(breed: DogBreed) {
    if (!user) {
      setPage("Login");
      return;
    }

    const alreadySaved = favourites.some(
      (item) => item.id === breed.id
    );

    try {
      if (alreadySaved) {
        await removeFavourite(user.uid, breed.id);

        setFavourites((previous) =>
          previous.filter((item) => item.id !== breed.id)
        );
      } else {
        await saveFavourite(user.uid, breed);

        const newFavourite: Favourite = {
          id: breed.id,
          name: breed.attributes.name,
          description: breed.attributes.description,
          imageUrl: `https://dogapi.dog/api/v2/breeds/${breed.id}/image`,
          lifespan: breed.attributes.life
            ? `${breed.attributes.life.min}-${breed.attributes.life.max} years`
            : "Unknown"
        };

        setFavourites((previous) => [
          ...previous,
          newFavourite
        ]);
      }
    } catch (error) {
      console.error("Could not update favourites:", error);
      alert("Something went wrong. Please try again.");
    }
  }

  async function handleLogout() {
    await logout();
    setPage("Home");
  }

  if (loading) {
    return <p>Loading DogFinder...</p>;
  }

  return (
    <div className="dogfinder">
      <Navbar
        page={page}
        setPage={setPage}
        isLoggedIn={!!user}
        onLogout={handleLogout}
      />

      {page === "Home" && <Home />}

      {page === "Breeds" && (
        <Breeds
          favourites={favourites.map((item) => item.id)}
          onToggleFavourite={toggleFavourite}
          isLoggedIn={!!user}
        />
      )}

      {page === "Favourites" && (
        <Favourites
          favourites={favourites}
          onRemove={async (id) => {
            if (!user) return;

            try {
              await removeFavourite(user.uid, id);

              setFavourites((previous) =>
                previous.filter((item) => item.id !== id)
              );
            } catch (error) {
              console.error(error);
              alert("Could not remove favourite.");
            }
          }}
          isLoggedIn={!!user}
        />
      )}

      {page === "Login" && (
        user ? (
          <main className="page">
            <h1>You are already logged in!</h1>
            <p>{user.email}</p>
          </main>
        ) : (
          <Login />
        )
      )}

      <footer className="footer">
        <p>DogFinder © 2026 – Discover your favourite breeds.</p>
      </footer>
    </div>
  );
}

export default AppHarjoitus;
