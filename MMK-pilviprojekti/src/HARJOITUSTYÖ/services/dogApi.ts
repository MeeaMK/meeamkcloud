export interface DogBreed {
  id: string;
  type: string;
  attributes: {
    name: string;
    description: string;
    life?: {
      min: number;
      max: number;
    };
    male_weight?: {
      min: number;
      max: number;
    };
    female_weight?: {
      min: number;
      max: number;
    };
    origin?: {
      country?: string;
    };
    hypoallergenic?: boolean;
  };
}

export async function getDogBreeds(): Promise<DogBreed[]> {
  const response = await fetch(
    "https://dogapi.dog/api/v2/breeds?page[size]=1000"
  );

  if (!response.ok) {
    throw new Error("Could not load dog breeds");
  }

  const result = await response.json();

  return result.data;
}

export function getBreedImage(id: string) {
  return `https://dogapi.dog/api/v2/breeds/${id}/image`;
}