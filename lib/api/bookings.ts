import { api } from "@/lib/axios"
import type {
  BookingEnquiryPayload,
  BookingQuote,
  BookingQuotePayload,
  ChildPolicy,
} from "@/lib/types"

export async function createBookingEnquiry(payload: BookingEnquiryPayload) {
  const response = await api.post("/bookings/enquiry", payload)
  return response.data
}

export async function quoteBooking(payload: BookingQuotePayload) {
  const response = await api.post<BookingQuote>("/bookings/quote", payload)
  return response.data
}

export async function fetchChildPolicy() {
  const response = await api.get<ChildPolicy>("/bookings/child-policy")
  return response.data
}
