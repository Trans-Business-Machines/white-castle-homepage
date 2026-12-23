import { useQuery } from "@tanstack/react-query"
import { fetchChildPolicy, quoteBooking } from "@/lib/api/bookings"
import type { BookingQuotePayload } from "@/lib/types"

export function useBookingQuote(payload: BookingQuotePayload | null) {
  return useQuery({
    queryKey: ["bookings", "quote", payload],
    queryFn: () => quoteBooking(payload as BookingQuotePayload),
    enabled: payload !== null,
    staleTime: 30_000,
    retry: false,
  })
}

export function useChildPolicy() {
  return useQuery({
    queryKey: ["bookings", "child-policy"],
    queryFn: fetchChildPolicy,
    staleTime: 2 * 60 * 1000,
  })
}
