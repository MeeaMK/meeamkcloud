import { getApp } from "firebase/app";

import {
  getFirestore,
  collection,
  doc,
  setDoc,
  deleteDoc,
  getDocs
} from "firebase/firestore";

import type { DogBreed } from "./dogApi";

export type Favourite = {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  lifespan?: string;
};

const db = getFirestore(getApp());

export async function getFavourites(
  uid: string
): Promise<Favourite[]> {
  const favouritesRef = collection(
    db,
    "users",
    uid,
    "favourites"
  );

  const snapshot = await getDocs(favouritesRef);

  return snapshot.docs.map((item) => ({
    ...item.data(),
    id: item.id
  })) as Favourite[];
}

export async function saveFavourite(
  uid: string,
  breed: DogBreed
) {
  const favouriteRef = doc(
    db,
    "users",
    uid,
    "favourites",
    breed.id
  );

  await setDoc(favouriteRef, {
    name: breed.attributes.name,
    description: breed.attributes.description,
    imageUrl: `https://dogapi.dog/api/v2/breeds/${breed.id}/image`,
    lifespan: breed.attributes.life
      ? `${breed.attributes.life.min}-${breed.attributes.life.max} years`
      : "Unknown"
  });
}

export async function removeFavourite(
  uid: string,
  breedId: string
) {
  const favouriteRef = doc(
    db,
    "users",
    uid,
    "favourites",
    breedId
  );

  await deleteDoc(favouriteRef);
}
