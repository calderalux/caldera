import { http, HttpResponse } from "msw";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

export const handlers = [
  // Packages
  http.get(`${API_URL}/packages`, () => {
    return HttpResponse.json({
      packages: [
        {
          id: "1",
          destination_id: "1",
          title: "Luxury Lagos Experience",
          description: "Experience the vibrant energy of Nigeria's commercial capital with luxury accommodations and exclusive experiences.",
          category: "City Break",
          duration_days: 3,
          group_size_limit: 8,
          inclusions: ["5-star hotel", "Private guide", "Airport transfers"],
          exclusions: ["International flights", "Travel insurance"],
          base_price: 299,
          discount_percent: 10,
          featured: true,
          is_published: true,
          created_at: "2024-01-15T10:00:00Z",
        },
        {
          id: "2",
          destination_id: "2",
          title: "Cape Town Adventure",
          description: "Discover the beauty of the Mother City with Table Mountain views and wine country tours.",
          category: "Adventure",
          duration_days: 5,
          group_size_limit: 6,
          inclusions: ["Luxury villa", "Private chef", "Wine tastings"],
          exclusions: ["International flights", "Travel insurance"],
          base_price: 599,
          discount_percent: 15,
          featured: true,
          is_published: true,
          created_at: "2024-01-20T10:00:00Z",
        },
      ],
      total: 2,
      limit: 20,
      offset: 0,
      hasMore: false,
    });
  }),

  http.get(`${API_URL}/packages/:id`, ({ params }) => {
    const { id } = params;
    return HttpResponse.json({
      id,
      destination_id: "1",
      title: "Luxury Lagos Experience",
      description: "Experience the vibrant energy of Nigeria's commercial capital with luxury accommodations and exclusive experiences.",
      category: "City Break",
      duration_days: 3,
      group_size_limit: 8,
      inclusions: ["5-star hotel", "Private guide", "Airport transfers"],
      exclusions: ["International flights", "Travel insurance"],
      base_price: 299,
      discount_percent: 10,
      featured: true,
      is_published: true,
      created_at: "2024-01-15T10:00:00Z",
    });
  }),

  // Destinations
  http.get(`${API_URL}/destinations`, () => {
    return HttpResponse.json({
      destinations: [
        {
          id: "1",
          name: "Lagos",
          description: "Nigeria's commercial capital and largest city",
          location: "Lagos, Nigeria",
          image_gallery: ["/images/lagos-1.jpg", "/images/lagos-2.jpg"],
          rating: 4.8,
          review_count: 124,
          created_at: "2024-01-10T10:00:00Z",
        },
        {
          id: "2",
          name: "Cape Town",
          description: "The Mother City with stunning mountain and ocean views",
          location: "Cape Town, South Africa",
          image_gallery: ["/images/cape-town-1.jpg", "/images/cape-town-2.jpg"],
          rating: 4.9,
          review_count: 89,
          created_at: "2024-01-12T10:00:00Z",
        },
      ],
      total: 2,
      limit: 20,
      offset: 0,
      hasMore: false,
    });
  }),

  // Bookings
  http.get(`${API_URL}/bookings`, () => {
    return HttpResponse.json({
      bookings: [],
      total: 0,
      limit: 20,
      offset: 0,
      hasMore: false,
    });
  }),

  http.post(`${API_URL}/bookings`, async ({ request }) => {
    const body = await request.json();
    return HttpResponse.json({
      bookingId: "booking-123",
      tx_ref: "tx-ref-123",
      total_usd: 299,
      pricing_breakdown: {
        base: 299,
        options: [],
        discount: 0,
        taxes: 0,
        total: 299,
        currency: "USD",
      },
      qr_code_url: "https://example.com/qr/booking-123",
    });
  }),

  // Reviews
  http.get(`${API_URL}/reviews`, () => {
    return HttpResponse.json({
      reviews: [
        {
          id: "1",
          package_id: "1",
          user_id: "user-1",
          rating: 5,
          comment: "Amazing experience! Highly recommended.",
          created_at: "2024-01-25T10:00:00Z",
        },
      ],
      total: 1,
      limit: 20,
      offset: 0,
      hasMore: false,
    });
  }),
];

