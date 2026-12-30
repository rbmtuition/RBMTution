export type Testimonial = {
  name: string;
  detail: string;
  rating: number;
  quote: string;
  avatar: string;
};

export const googleReviewsSummary = {
  rating: 4.6,
  countLabel: "385+",
  url: "https://www.google.com/maps/place/?q=place_id:ChIJdSCd8mzS6qcRGpEixjjsChE",
};

export const testimonials: Testimonial[] = [
  {
    name: "Pradeep Choudhary",
    detail: "Local Guide · 9 reviews",
    rating: 5,
    quote:
      "I had a really good experience with this tuition finding bureau. The entire process was transparent and professional from the beginning. They personally called me to explain the registration process and answered all my questions patiently.",
    avatar: "/reviews/pradeep-choudhary.webp",
  },
  {
    name: "Roli Gupta",
    detail: "Google review",
    rating: 5,
    quote: "I felt very welcomed here. Teachers are very humble and helpful.",
    avatar: "/reviews/roli-gupta.webp",
  },
  {
    name: "Premlata",
    detail: "Google review",
    rating: 5,
    quote:
      "Good platform for bringing the teaching and learning (students) community together.",
    avatar: "/reviews/premlata.webp",
  },
  {
    name: "Amit Kumar",
    detail: "Google review",
    rating: 5,
    quote:
      "Awesome guidelines and the best home tutors community is 'RBM'. Nice to talk to you, Sandip sir.",
    avatar: "/reviews/amit-kumar.webp",
  },
  {
    name: "Harsh Raj",
    detail: "Google review",
    rating: 5,
    quote:
      "Very good communication skills you have. You explained it very smoothly.",
    avatar: "/reviews/harsh-raj.webp",
  },
  {
    name: "Himanshu Gupta",
    detail: "Google review",
    rating: 5,
    quote: "Good for children's education.",
    avatar: "/reviews/himanshu-gupta.webp",
  },
];
