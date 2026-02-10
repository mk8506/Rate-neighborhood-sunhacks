export type Area = {
  zipcode: number,
  city: string,
  population: number,
  safety: number,
  publicEdu: number,
  affordability: number,
  description: string,
  traits: string[],
};

export type CreateReview = {
  area: number, // Area Zipcode
  safety: number,
  publicEdu: number,
  affordability: number,
  review: string,
  traits: string[],
};

export type Review = {
  id: number,
} & CreateReview;
