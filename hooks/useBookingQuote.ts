import { useQuery } from "@tanstack/react-query"
import { quoteBooking } from "@/lib/api/bookings"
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
