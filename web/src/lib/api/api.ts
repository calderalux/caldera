import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "../store";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: API_URL,
    prepareHeaders: (headers, { getState }) => {
      // Add auth headers if needed
      const state = getState() as RootState;
      // const token = state.auth?.token;
      // if (token) {
      //   headers.set("authorization", `Bearer ${token}`);
      // }
      return headers;
    },
  }),
  tagTypes: ["Package", "Destination", "Booking", "Review"],
  endpoints: (builder) => ({
    // Packages
    getPackages: builder.query({
      query: (params = {}) => ({
        url: "/packages",
        params,
      }),
      providesTags: ["Package"],
    }),
    getPackage: builder.query({
      query: (id: string) => `/packages/${id}`,
      providesTags: (result, error, id) => [{ type: "Package", id }],
    }),
    
    // Destinations
    getDestinations: builder.query({
      query: (params = {}) => ({
        url: "/destinations",
        params,
      }),
      providesTags: ["Destination"],
    }),
    getDestination: builder.query({
      query: (id: string) => `/destinations/${id}`,
      providesTags: (result, error, id) => [{ type: "Destination", id }],
    }),
    
    // Bookings
    getBookings: builder.query({
      query: (params = {}) => ({
        url: "/bookings",
        params,
      }),
      providesTags: ["Booking"],
    }),
    createBooking: builder.mutation({
      query: (booking) => ({
        url: "/bookings",
        method: "POST",
        body: booking,
      }),
      invalidatesTags: ["Booking"],
    }),
    
    // Reviews
    getReviews: builder.query({
      query: (packageId: string) => `/reviews?packageId=${packageId}`,
      providesTags: ["Review"],
    }),
    createReview: builder.mutation({
      query: (review) => ({
        url: "/reviews",
        method: "POST",
        body: review,
      }),
      invalidatesTags: ["Review"],
    }),
  }),
});

export const {
  useGetPackagesQuery,
  useGetPackageQuery,
  useGetDestinationsQuery,
  useGetDestinationQuery,
  useGetBookingsQuery,
  useCreateBookingMutation,
  useGetReviewsQuery,
  useCreateReviewMutation,
} = api;

