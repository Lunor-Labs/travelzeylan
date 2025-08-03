export interface Testimonial {
  name: string;
  location: string;
  content: string;
  rating: number;
  avatar: string;
  tripDate: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Schmidt Family",
    location: "Munich, Germany",
    content: "Our two-week Sri Lanka adventure exceeded all expectations. The guides were knowledgeable, the accommodations perfect, and our children loved every moment. TravelZeylan made our dream vacation a reality.",
    rating: 5,
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    tripDate: "October 2023"
  },
  {
    name: "Anna & Michael Weber",
    location: "Hamburg, Germany",
    content: "The wildlife safari was absolutely incredible! We saw elephants, leopards, and so many birds. The local guides knew exactly where to find the best wildlife viewing spots. Highly recommended!",
    rating: 5,
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    tripDate: "March 2023"
  },
  {
    name: "Müller Family",
    location: "Frankfurt, Germany",
    content: "Traveling with three kids seemed daunting, but TravelZeylan handled everything perfectly. The itinerary was family-friendly, accommodations were excellent, and the cultural experiences were educational and fun.",
    rating: 5,
    avatar: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    tripDate: "December 2023"
  },
  {
    name: "Thomas & Petra Klein",
    location: "Berlin, Germany",
    content: "The tea country tour was magical. The scenic train ride, tea plantation visits, and mountain views were breathtaking. Our guide shared fascinating stories about local culture and history.",
    rating: 5,
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    tripDate: "August 2023"
  },
  {
    name: "Hoffmann Family",
    location: "Cologne, Germany",
    content: "Outstanding service from start to finish. The customized itinerary perfectly matched our interests, and the 24/7 support gave us peace of mind. Sri Lanka is now our favorite destination!",
    rating: 5,
    avatar: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    tripDate: "February 2024"
  },
  {
    name: "Lisa & David Wagner",
    location: "Stuttgart, Germany",
    content: "The beach resorts were paradise, and the cultural sites were fascinating. TravelZeylan found the perfect balance between relaxation and exploration. We're already planning our next trip!",
    rating: 4,
    avatar: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    tripDate: "January 2024"
  }
];