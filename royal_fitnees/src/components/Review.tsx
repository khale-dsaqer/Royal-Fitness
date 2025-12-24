import React from "react";

type ReviewItem = {
  name: string;
  image: string;
  rating: number;
  text: string;
};

const reviews: ReviewItem[] = [
  {
    name: "John",
    image:
      "https://images.unsplash.com/photo-1628875986840-b6f3791d8edc?fm=jpg&q=60&w=3000",
    rating: 5,
    text:
      "Such a welcoming space. There is no toxic fitness culture vibe at all. All of the trainers and the other members have been so welcoming, encouraging, and supportive.",
  },
  {
    name: "Draven",
    image:
      "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg",
    rating: 4, // 👈 فقط 4 نجوم
    text:
      "The staff is fantastic and very professional. You also care about the well-being of your clients.",
  },
  {
    name: "Robert",
    image:
      "https://images.unsplash.com/photo-1552642986-ccb41e7059e7?fm=jpg&q=60&w=3000",
    rating: 5,
    text:
      "There are people of all fitness levels working out so it doesn't matter if you're just starting out.",
  },
];

type StarsProps = {
  count: number;
  max?: number;
};

function Stars({ count, max = 5 }: StarsProps) {
  return (
    <div className="rating" aria-label={`${count} out of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => (
        <i
          key={i}
          className={i < count ? "bx bxs-star" : "bx bx-star"}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function Review() {
  return (
    <section className="review" id="review">
      <div className="review-box">
        <h2 className="heading">
          Client <span>Reviews</span>
        </h2>

        <div className="wrapper">
          {reviews.map((r) => (
            <div className="review-item" key={r.name}>
              <img src={r.image} alt={`${r.name} review`} />
              <h2>{r.name}</h2>
              <Stars count={r.rating} />
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}