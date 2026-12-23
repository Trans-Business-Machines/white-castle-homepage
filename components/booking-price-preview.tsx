"use client"

import { Loader, ReceiptText, RotateCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getApiErrorMessage } from "@/lib/api/errors"
import {
  MEAL_PLAN_LABELS,
  type MealPlan,
} from "@/lib/schemas/availability"
import { formatRateInCurrency } from "@/lib/units"
import type { BookingQuote } from "@/lib/types"

interface BookingPricePreviewProps {
  quote: BookingQuote | undefined
  isPending: boolean
  isError: boolean
  error: unknown
  onRetry: () => void
}

function nightsLabel(nights: number) {
  return `${nights} ${nights === 1 ? "night" : "nights"}`
}

function PriceLine({
  label,
  detail,
  value,
}: {
  label: string
  detail?: string
  value: string
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <dt className="text-sm text-foreground">{label}</dt>
        {detail ? (
          <p className="text-xs text-brand-hint">{detail}</p>
        ) : null}
      </div>
      <dd className="shrink-0 font-mono text-sm text-foreground">{value}</dd>
    </div>
  )
}

/**
 * Estimated price breakdown shown on the public booking request form. Uses
 * the same backend pricing rules as the saved booking.
 */
export function BookingPricePreview({
  quote,
  isPending,
  isError,
  error,
  onRetry,
}: BookingPricePreviewProps) {
  if (isPending) {
    return (
      <div
        aria-live="polite"
        className="flex items-center gap-2 rounded-xl border border-brand-line bg-background p-4 text-sm text-brand-ink"
      >
        <Loader aria-hidden="true" className="size-4 animate-spin" />
        Calculating estimated price…
      </div>
    )
  }

  if (isError) {
    return (
      <div
        role="alert"
        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-error-ink/30 bg-error-ink/5 p-4 text-sm text-error-ink"
      >
        <span>
          {getApiErrorMessage(error, "We couldn't calculate an estimate.")}
        </span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onRetry}
          className="h-9 rounded-full border-brand-line bg-background px-3"
        >
          <RotateCw aria-hidden="true" className="size-3.5" />
          Retry
        </Button>
      </div>
    )
  }

  if (!quote) return null

  const mealPlanLabel =
    MEAL_PLAN_LABELS[quote.meal_plan as MealPlan] ?? quote.meal_plan
  const currency = quote.currency || "KES"

  return (
    <section
      aria-live="polite"
      className="grid gap-3 rounded-xl border border-brand-line bg-background p-4"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary">
            <ReceiptText aria-hidden="true" className="size-4" />
          </span>
          <h3 className="font-heading text-base font-bold text-foreground">
            Price estimate
          </h3>
        </div>
        <span className="text-xs text-brand-hint">
          Room {quote.room_number} · {nightsLabel(quote.nights)}
        </span>
      </div>

      <dl className="grid gap-2.5">
        <PriceLine
          label={`${mealPlanLabel} × ${nightsLabel(quote.nights)}`}
          detail={`${formatRateInCurrency(quote.plan_rate_per_night, currency)} / night${
            quote.meal_plan_surcharge > 0
              ? ` · includes ${formatRateInCurrency(quote.meal_plan_surcharge, currency)} meal plan`
              : ""
          }`}
          value={formatRateInCurrency(quote.plan_total, currency)}
        />
        {quote.extra_adults > 0 ? (
          <PriceLine
            label={`Extra ${quote.extra_adults === 1 ? "adult" : "adults"} (${quote.extra_adults})`}
            detail={`${formatRateInCurrency(quote.extra_adult_rate_per_night, currency)} × ${nightsLabel(quote.nights)}`}
            value={formatRateInCurrency(quote.extra_adults_total, currency)}
          />
        ) : null}
        {quote.children_6_to_12 > 0 ? (
          <PriceLine
            label={`Children 6–12 sharing (${quote.children_6_to_12})`}
            detail={`${formatRateInCurrency(quote.extra_adult_rate_per_night, currency)} × ${nightsLabel(quote.nights)}`}
            value={formatRateInCurrency(
              quote.children_sharing_total,
              currency
            )}
          />
        ) : null}
        {quote.children_under_5 > 0 ? (
          <PriceLine
            label={`Children 0–5 sharing (${quote.children_under_5})`}
            value="Free"
          />
        ) : null}
        {quote.child_room_children_6_to_12 > 0 ? (
          <PriceLine
            label={`Separate child room — Room ${quote.child_room_number} (${quote.child_room_children_6_to_12} ${
              quote.child_room_children_6_to_12 === 1 ? "child" : "children"
            })`}
            detail={`${quote.child_room_rate_percentage}% of ${formatRateInCurrency(quote.child_room_plan_rate_per_night, currency)} plan rate × ${nightsLabel(quote.nights)}`}
            value={formatRateInCurrency(quote.child_room_total, currency)}
          />
        ) : null}
      </dl>

      <div className="grid gap-2 border-t border-brand-line pt-3">
        <div className="flex items-center justify-between gap-4">
          <span className="font-heading text-base font-bold text-foreground">
            Estimated total
          </span>
          <span className="font-mono text-base font-bold text-foreground">
            {formatRateInCurrency(quote.total_amount, currency)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 text-sm text-brand-ink">
          <span>Deposit after approval ({quote.deposit_percentage}%)</span>
          <span className="font-mono">
            {formatRateInCurrency(quote.deposit_amount, currency)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 text-sm text-brand-ink">
          <span>Balance after deposit</span>
          <span className="font-mono">
            {formatRateInCurrency(quote.balance_amount, currency)}
          </span>
        </div>
      </div>

      <p className="text-xs text-brand-hint">
        Estimate based on current rates. Reception confirms the final total
        when approving your request.
      </p>
    </section>
  )
}
