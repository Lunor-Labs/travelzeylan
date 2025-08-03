export interface Tour {
  title: string;
  description: string;
  image: string;
  price: number;
  duration: string;
  groupSize: string;
  destinations: string;
  category: string;
  rating: number;
}

export const tours: Tour[] = [
  {
    title: "Cultural Heritage Explorer",
    description: "Immerse yourself in Sri Lanka's rich cultural tapestry with visits to ancient temples, royal palaces, and UNESCO World Heritage sites. Perfect for families interested in history and spirituality.",
    image: "https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
    price: 1299,
    duration: "10 days",
    groupSize: "Max 8 people",
    destinations: "Kandy, Sigiriya, Polonnaruwa, Dambulla",
    category: "Cultural",
    rating: 4.9
  },
  {
    title: "Wildlife Safari Adventure",
    description: "Experience Sri Lanka's incredible biodiversity with guided safaris in multiple national parks. Spot elephants, leopards, and exotic birds in their natural habitat.",
    image: "https://images.pexels.com/photos/631292/pexels-photo-631292.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
    price: 1599,
    duration: "12 days",
    groupSize: "Max 6 people",
    destinations: "Yala, Udawalawe, Minneriya, Wilpattu",
    category: "Wildlife",
    rating: 4.8
  },
  {
    title: "Tropical Beach Paradise",
    description: "Relax on pristine beaches, enjoy water sports, and experience coastal culture. Includes beachfront accommodations and authentic seafood experiences.",
    image: "https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
    price: 999,
    duration: "8 days",
    groupSize: "Max 10 people",
    destinations: "Mirissa, Unawatuna, Hikkaduwa, Bentota",
    category: "Beach",
    rating: 4.7
  },
  {
    title: "Hill Country Tea Trail",
    description: "Journey through misty mountains, tea plantations, and charming colonial towns. Includes tea factory tours, scenic train rides, and mountain hiking.",
    image: "https://images.pexels.com/photos/1174732/pexels-photo-1174732.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
    price: 1199,
    duration: "9 days",
    groupSize: "Max 8 people",
    destinations: "Nuwara Eliya, Ella, Kandy, Bandarawela",
    category: "Nature",
    rating: 4.9
  },
  {
    title: "Family Adventure Complete",
    description: "The ultimate Sri Lankan family experience combining culture, wildlife, beaches, and adventure activities. Specially designed for families with children.",
    image: "https://images.pexels.com/photos/9222071/pexels-photo-9222071.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
    price: 1899,
    duration: "15 days",
    groupSize: "Max 6 people",
    destinations: "All major regions of Sri Lanka",
    category: "Family",
    rating: 5.0
  },
  {
    title: "Culinary & Cultural Journey",
    description: "Taste authentic Sri Lankan cuisine while exploring local markets, spice gardens, and cooking classes. A feast for all your senses.",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
    price: 1399,
    duration: "11 days",
    groupSize: "Max 8 people",
    destinations: "Colombo, Kandy, Galle, Negombo",
    category: "Culinary",
    rating: 4.8
  }
];