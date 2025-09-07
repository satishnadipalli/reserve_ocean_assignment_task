export interface Event {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  venue: string
  price: number
  currency: string
  category: string
  organizer: string
  image: string
  attendees: number
  maxAttendees: number
  tags: string[]
  featured: boolean
}

export const mockEvents: Event[] = [
  {
    id: "1",
    title: "Tech Innovation Summit 2024",
    description:
      "Join industry leaders for a day of cutting-edge technology discussions and networking. Explore the latest trends in AI, blockchain, and sustainable tech solutions.",
    date: "2024-12-15",
    time: "09:00",
    location: "San Francisco, CA",
    venue: "Moscone Center",
    price: 99,
    currency: "USD",
    category: "Conference",
    organizer: "TechCorp Events",
    image: "/tech-conference-modern-stage.jpg",
    attendees: 487,
    maxAttendees: 500,
    tags: ["Technology", "AI", "Networking", "Innovation"],
    featured: true,
  },
  {
    id: "2",
    title: "Digital Marketing Masterclass",
    description:
      "Learn the latest digital marketing strategies from industry experts in this hands-on workshop. Perfect for marketers looking to enhance their skills.",
    date: "2024-12-18",
    time: "10:00",
    location: "New York, NY",
    venue: "Marketing Hub NYC",
    price: 149,
    currency: "USD",
    category: "Workshop",
    organizer: "Digital Marketing Pro",
    image: "/digital-marketing-workshop-presentation.jpg",
    attendees: 42,
    maxAttendees: 50,
    tags: ["Marketing", "Digital", "Strategy", "Workshop"],
    featured: true,
  },
  {
    id: "3",
    title: "Startup Founders Meetup",
    description:
      "Connect with fellow entrepreneurs and share insights in this exclusive networking event. Great for early-stage founders and investors.",
    date: "2024-12-20",
    time: "18:00",
    location: "Austin, TX",
    venue: "Capital Factory",
    price: 0,
    currency: "USD",
    category: "Networking",
    organizer: "Austin Startup Community",
    image: "/startup-networking-event-modern-space.jpg",
    attendees: 89,
    maxAttendees: 100,
    tags: ["Startup", "Networking", "Entrepreneurship", "Free"],
    featured: false,
  },
  {
    id: "4",
    title: "Web Development Bootcamp",
    description:
      "Intensive 3-day bootcamp covering modern web development technologies including React, Node.js, and cloud deployment.",
    date: "2024-12-22",
    time: "09:00",
    location: "Seattle, WA",
    venue: "Code Academy Seattle",
    price: 299,
    currency: "USD",
    category: "Workshop",
    organizer: "Code Masters",
    image: "/web-dev-bootcamp.png",
    attendees: 28,
    maxAttendees: 30,
    tags: ["Programming", "Web Development", "React", "Bootcamp"],
    featured: false,
  },
  {
    id: "5",
    title: "UX Design Conference 2024",
    description:
      "Explore the future of user experience design with leading designers and researchers. Includes workshops and portfolio reviews.",
    date: "2024-12-25",
    time: "09:30",
    location: "Los Angeles, CA",
    venue: "Design Center LA",
    price: 179,
    currency: "USD",
    category: "Conference",
    organizer: "UX Professionals",
    image: "/ux-design-conference-modern-venue.jpg",
    attendees: 156,
    maxAttendees: 200,
    tags: ["Design", "UX", "UI", "Research"],
    featured: true,
  },
  {
    id: "6",
    title: "Data Science Workshop",
    description:
      "Hands-on workshop covering machine learning, data visualization, and statistical analysis using Python and R.",
    date: "2024-12-28",
    time: "10:00",
    location: "Boston, MA",
    venue: "MIT Innovation Lab",
    price: 199,
    currency: "USD",
    category: "Workshop",
    organizer: "Data Science Institute",
    image: "/data-science-workshop-analytics.jpg",
    attendees: 67,
    maxAttendees: 80,
    tags: ["Data Science", "Machine Learning", "Python", "Analytics"],
    featured: false,
  },
  {
    id: "7",
    title: "Blockchain & Crypto Summit",
    description:
      "Deep dive into blockchain technology, cryptocurrency trends, and decentralized finance with industry experts.",
    date: "2024-12-30",
    time: "09:00",
    location: "Miami, FL",
    venue: "Crypto Convention Center",
    price: 249,
    currency: "USD",
    category: "Conference",
    organizer: "Blockchain Alliance",
    image: "/blockchain-cryptocurrency-conference.jpg",
    attendees: 234,
    maxAttendees: 300,
    tags: ["Blockchain", "Cryptocurrency", "DeFi", "Technology"],
    featured: true,
  },
  {
    id: "8",
    title: "Creative Writing Workshop",
    description:
      "Improve your creative writing skills with published authors. Covers fiction, poetry, and creative non-fiction techniques.",
    date: "2025-01-02",
    time: "14:00",
    location: "Portland, OR",
    venue: "Writers' Loft",
    price: 89,
    currency: "USD",
    category: "Workshop",
    organizer: "Portland Writers Guild",
    image: "/creative-writing-workshop-cozy-space.jpg",
    attendees: 18,
    maxAttendees: 25,
    tags: ["Writing", "Creative", "Literature", "Arts"],
    featured: false,
  },
  {
    id: "9",
    title: "Sustainable Business Forum",
    description:
      "Explore sustainable business practices and environmental responsibility with leading companies and sustainability experts.",
    date: "2025-01-05",
    time: "08:30",
    location: "Denver, CO",
    venue: "Green Business Center",
    price: 129,
    currency: "USD",
    category: "Conference",
    organizer: "Sustainability First",
    image: "/sustainable-business-green-conference.jpg",
    attendees: 145,
    maxAttendees: 180,
    tags: ["Sustainability", "Business", "Environment", "Green"],
    featured: false,
  },
  {
    id: "10",
    title: "Mobile App Development Intensive",
    description:
      "Learn to build native mobile apps for iOS and Android. Covers Swift, Kotlin, and cross-platform development.",
    date: "2025-01-08",
    time: "09:00",
    location: "Chicago, IL",
    venue: "Mobile Dev Academy",
    price: 349,
    currency: "USD",
    category: "Workshop",
    organizer: "Mobile Masters",
    image: "/mobile-app-development-workshop.jpg",
    attendees: 31,
    maxAttendees: 40,
    tags: ["Mobile", "iOS", "Android", "Development"],
    featured: true,
  },
]

export const categories = ["All Categories", "Conference", "Workshop", "Networking", "Seminar", "Webinar"]

export const locations = [
  "All Locations",
  "San Francisco, CA",
  "New York, NY",
  "Austin, TX",
  "Seattle, WA",
  "Los Angeles, CA",
  "Boston, MA",
  "Miami, FL",
  "Portland, OR",
  "Denver, CO",
  "Chicago, IL",
]
