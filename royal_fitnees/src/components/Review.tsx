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
      "https://images.unsplash.com/photo-1628875986840-b6f3791d8edc?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2hpdGUlMjBndXl8ZW58MHx8MHx8fDA%3D",
    rating: 5,
    text:
      "Such a welcoming space. There is no toxic fitness culture vibe at all. All of the trainers and the other members have been so welcoming, encouraging, and supportive. They truly meet you where you are at...",
  },
  {
    name: "Draven",
    image:
      "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?cs=srgb&dl=pexels-italo-melo-881954-2379004.jpg&fm=jpg",
    rating: 4,
    text:
      "The staff is fantastic and very professional... You also care about the well-being of your clients and if there's any injuries etc. you change program accordingly without any hesitation.",
  },
  {
    name: "Robert",
    image:
      "https://images.unsplash.com/photo-1552642986-ccb41e7059e7?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z29vZCUyMGxvb2tpbmclMjBndXl8ZW58MHx8MHx8fDA%3D",
    rating: 5,
    text:
      'There are people of all fitness levels working out so it doesn\'t matter if you\'re just starting out, "I don\'t feel so self-conscious when exercising next to all the “super-fit” people".',
  },
];

type StarsProps = { count: number; max?: number };

function Stars({ count, max = 5 }: StarsProps) {
  const safeCount = Math.max(0, Math.min(count, max));

  return (
    <div className="rating" aria-label={`${safeCount} out of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => (
        <i
          key={i}
          className={`bx bx-star ${i < safeCount ? "is-filled" : ""}`}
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
      </div>``
    </section>
  );
}