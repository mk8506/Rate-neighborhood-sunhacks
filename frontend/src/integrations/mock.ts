import {Area, CreateReview, Review} from "@/integrations/types.ts";

function idGen() {
  let next = 0;
  return function() {
    return next++;
  }
}

const nextReviewId = idGen();

let areas: Area[] = [
  {
    zipcode: 10000,
    city: "Phoenix",
    population: 235893,
    safety: 4.7,
    publicEdu: 3.4,
    affordability: 3.9,
    description: "Bla bla bla",
    traits: ["foo", "bar"],
  },
  {
    zipcode: 10001,
    city: "Phoenix",
    population: 235893,
    safety: 4.7,
    publicEdu: 3.4,
    affordability: 3.9,
    description: "Bla bla bla",
    traits: ["foo", "bar"],
  },
  {
    zipcode: 10002,
    city: "Tempe",
    population: 235893,
    safety: 4.7,
    publicEdu: 3.4,
    affordability: 3.9,
    description: "Bla bla bla",
    traits: ["foo", "bar"],
  }
]

let reviews: Review[] = [
  {
    id: nextReviewId(),
    area: 10000,
    affordability: 4,
    publicEdu: 3,
    safety: 5,
    review: "",
    traits: []
  }
]

export function getAreas() {
  return areas;
}

export function getArea(zipcode: number) {
  return areas.find(e => e.zipcode == zipcode) || null;
}

export function getReviews(zipcode: number) {
  return reviews.filter(e => e.area == zipcode);
}

export function createReview(n: CreateReview) {
  const review = n as Review;
  review.id = nextReviewId();
  review.safety = Math.round(review.safety);
  review.publicEdu = Math.round(review.publicEdu);
  review.affordability = Math.round(review.affordability);
  reviews.push(review);
}
