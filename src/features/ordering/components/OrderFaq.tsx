'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { LEAD_TIME_HOURS } from '@/shared/constants/business'

interface FaqItem {
  q: string
  a: string
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'How do I pay?',
    a: 'Order via WhatsApp (Option A) — payment is arranged directly with the baker. For card payment, use Homemade (Option B).',
  },
  {
    q: 'How far in advance must I order?',
    a: `Please place your order at least ${LEAD_TIME_HOURS} hours before your requested delivery time.`,
  },
  {
    q: 'Can I change or cancel my order?',
    // TODO: confirm cancellation policy with the baker.
    a: 'Contact us via WhatsApp to change or cancel your order before we start preparing it.',
  },
  {
    q: 'Do you deliver to campus?',
    a: 'Yes! We deliver within the University of Twente campus area in Enschede.',
  },
]

/** Animated FAQ accordion for the ordering section. */
export function OrderFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="divide-y divide-cocoa/10">
      {FAQ_ITEMS.map((item, index) => {
        const isOpen = openIndex === index

        return (
          <div key={item.q}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              <span className="font-display text-body-lg font-semibold text-cocoa">
                {item.q}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2, ease: 'easeInOut' }}
                className="shrink-0 text-teal"
                aria-hidden="true"
              >
                <ChevronDown className="h-5 w-5" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="answer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <p className="pb-4 text-body-md text-cocoa-soft">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
