'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, CalendarDays } from 'lucide-react'
import { cn } from '@/shared/lib/cn'

interface DeliveryDatePickerProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (date: string) => void
  currentDate?: string
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function getMinDate(): Date {
  const d = new Date()
  d.setHours(d.getHours() + 24)
  return d
}

export function DeliveryDatePicker({
  isOpen,
  onClose,
  onConfirm,
  currentDate,
}: DeliveryDatePickerProps) {
  const today = new Date()
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [selected, setSelected] = useState<string | undefined>(currentDate)

  const minDate = useMemo(() => getMinDate(), [])

  const daysInMonth = useMemo(() => {
    const first = new Date(viewYear, viewMonth, 1)
    const last = new Date(viewYear, viewMonth + 1, 0)
    const startPad = first.getDay() // 0=Sun
    const cells: (Date | null)[] = Array(startPad).fill(null)
    for (let d = 1; d <= last.getDate(); d++) {
      cells.push(new Date(viewYear, viewMonth, d))
    }
    return cells
  }, [viewYear, viewMonth])

  const isDisabled = (d: Date) => {
    const cell = new Date(d)
    cell.setHours(23, 59, 59)
    return cell < minDate
  }

  const toISO = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear((y) => y - 1) }
    else setViewMonth((m) => m - 1)
  }
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear((y) => y + 1) }
    else setViewMonth((m) => m + 1)
  }

  const formatSelected = (iso: string) => {
    const [y, m, d] = iso.split('-').map(Number)
    return new Date(y, m - 1, d).toLocaleDateString('en-NL', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
    })
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-cocoa/50"
            onClick={onClose}
          />
          <motion.div
            className="relative z-10 w-full max-w-sm rounded-t-3xl bg-cream p-6 sm:rounded-card"
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
          >
            {/* Header */}
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-teal" />
                <h3 className="font-display text-lg font-bold text-cocoa">
                  Choose Delivery Date
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-1.5 hover:bg-cocoa/5"
                aria-label="Close"
              >
                <X className="h-4 w-4 text-cocoa-soft" />
              </button>
            </div>

            <p className="mb-5 text-body-sm text-cocoa-soft">
              We need at least <strong className="text-cocoa">24 hours notice</strong> to bake your order fresh.
            </p>

            {/* Month navigation */}
            <div className="mb-4 flex items-center justify-between">
              <button
                type="button"
                onClick={prevMonth}
                className="rounded-full p-1.5 hover:bg-cocoa/5"
              >
                <ChevronLeft className="h-4 w-4 text-cocoa" />
              </button>
              <span className="font-display font-semibold text-cocoa">
                {MONTHS[viewMonth]} {viewYear}
              </span>
              <button
                type="button"
                onClick={nextMonth}
                className="rounded-full p-1.5 hover:bg-cocoa/5"
              >
                <ChevronRight className="h-4 w-4 text-cocoa" />
              </button>
            </div>

            {/* Day headers */}
            <div className="mb-2 grid grid-cols-7 text-center">
              {DAYS.map((d) => (
                <span key={d} className="text-label font-semibold text-cocoa-soft">
                  {d}
                </span>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-y-1">
              {daysInMonth.map((day, i) => {
                if (!day) return <span key={`pad-${i}`} />
                const iso = toISO(day)
                const disabled = isDisabled(day)
                const isSelected = selected === iso
                return (
                  <button
                    key={iso}
                    type="button"
                    disabled={disabled}
                    onClick={() => setSelected(iso)}
                    className={cn(
                      'mx-auto flex h-8 w-8 items-center justify-center rounded-full text-sm transition-colors',
                      disabled && 'cursor-not-allowed text-cocoa/25',
                      !disabled && !isSelected && 'hover:bg-teal-pale text-cocoa',
                      isSelected && 'bg-teal text-white font-bold',
                    )}
                  >
                    {day.getDate()}
                  </button>
                )
              })}
            </div>

            {/* Selected date display */}
            {selected && (
              <div className="mt-4 rounded-badge bg-teal-pale px-4 py-2 text-center text-body-sm text-teal font-semibold">
                {formatSelected(selected)}
              </div>
            )}

            {/* Confirm button */}
            <button
              type="button"
              disabled={!selected}
              onClick={() => { if (selected) { onConfirm(selected); onClose() } }}
              className={cn(
                'mt-4 w-full rounded-pill py-3 font-body text-body-md font-semibold transition-colors',
                selected
                  ? 'bg-coral text-white hover:bg-coral-dark'
                  : 'cursor-not-allowed bg-cocoa/10 text-cocoa/40',
              )}
            >
              {selected ? 'Confirm Delivery Date' : 'Select a date above'}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
