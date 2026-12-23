"use client"

import * as React from "react"
import { Check, ChevronsUpDown, Search } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { formatRoomType, getStatusMeta, isBookable } from "@/lib/units"
import type { Unit } from "@/lib/types"

interface RoomComboboxProps {
  id: string
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  rooms: Unit[] | undefined
  loading: boolean
  disabled?: boolean
  invalid?: boolean
  describedBy?: string
  className?: string
  placeholder?: string
  noneLabel?: string
  ariaLabel?: string
}

function roomLabel(room: Unit) {
  return `Room ${room.room_number} - ${formatRoomType(room.room_type)}`
}

/**
 * Searchable room picker for the public booking form. Lists unavailable rooms
 * disabled with their status, and optionally offers a "none" choice for the
 * separate child-room field.
 */
export function RoomCombobox({
  id,
  value,
  onChange,
  onBlur,
  rooms,
  loading,
  disabled,
  invalid,
  describedBy,
  className,
  placeholder = "Choose a room",
  noneLabel,
  ariaLabel,
}: RoomComboboxProps) {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const selected = rooms?.find((room) => room.room_id === value)
  const term = query.trim().toLowerCase()

  const filtered = (rooms ?? []).filter((room) => {
    if (!term) return true
    return [
      room.room_number,
      formatRoomType(room.room_type),
      getStatusMeta(room.status).label,
    ].some((text) => text.toLowerCase().includes(term))
  })
  const matchesNone = Boolean(
    noneLabel &&
      (!term ||
        noneLabel.toLowerCase().includes(term) ||
        "no separate room".includes(term))
  )

  function select(next: string) {
    onChange(next)
    setOpen(false)
    setQuery("")
  }

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) setQuery("")
      }}
      modal
    >
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          role="combobox"
          aria-label={ariaLabel}
          aria-expanded={open}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          disabled={disabled || loading || !rooms}
          onBlur={onBlur}
          className={cn(
            "justify-between font-normal",
            !selected && "text-muted-foreground",
            className
          )}
        >
          <span className="truncate">
            {selected
              ? roomLabel(selected)
              : loading
                ? "Loading rooms…"
                : placeholder}
          </span>
          <ChevronsUpDown aria-hidden="true" className="ml-2 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-(--radix-popover-trigger-width) p-2"
      >
        <div className="flex items-center gap-2 border-b border-brand-line px-1 pb-2">
          <Search
            aria-hidden="true"
            className="size-4 shrink-0 text-brand-hint"
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search room number or type"
            aria-label="Search rooms"
            className="h-8 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-brand-hint"
          />
        </div>

        <div
          role="listbox"
          aria-label="Rooms"
          className="mt-1 grid max-h-64 gap-0.5 overflow-y-auto"
        >
          {matchesNone ? (
            <button
              type="button"
              role="option"
              aria-selected={!selected}
              onClick={() => select("")}
              className="flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left text-sm transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
            >
              <span className="truncate">{noneLabel}</span>
              {!selected ? (
                <Check aria-hidden="true" className="size-4 shrink-0" />
              ) : null}
            </button>
          ) : null}

          {filtered.map((room) => {
            const bookable = isBookable(room)
            const status = getStatusMeta(room.status)
            const isSelected = selected?.room_id === room.room_id
            return (
              <button
                key={room.room_id}
                type="button"
                role="option"
                aria-selected={isSelected}
                disabled={!bookable}
                onClick={() => select(room.room_id)}
                className="flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left text-sm transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40"
              >
                <span className="flex min-w-0 flex-col">
                  <span className="truncate">{roomLabel(room)}</span>
                  {room.status.toLowerCase() === "available" ? null : (
                    <span className="truncate text-xs text-brand-hint">
                      {status.label}
                    </span>
                  )}
                </span>
                {isSelected ? (
                  <Check aria-hidden="true" className="size-4 shrink-0" />
                ) : null}
              </button>
            )
          })}

          {filtered.length === 0 && !matchesNone ? (
            <p className="px-2.5 py-3 text-sm text-brand-hint">
              No room found.
            </p>
          ) : null}
        </div>
      </PopoverContent>
    </Popover>
  )
}
