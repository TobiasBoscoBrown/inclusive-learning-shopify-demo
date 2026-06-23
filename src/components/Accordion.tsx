import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'

export interface AccordionItem {
  title: string
  content: React.ReactNode
  meta?: string
}

export function Accordion({
  items,
  defaultOpen = -1,
}: {
  items: AccordionItem[]
  defaultOpen?: number
}) {
  const [open, setOpen] = useState<number>(defaultOpen)
  const baseId = useId()

  return (
    <div className="divide-y divide-ink/10 overflow-hidden rounded-xl2 border border-ink/10 bg-cream-card">
      {items.map((item, i) => {
        const isOpen = open === i
        const btnId = `${baseId}-btn-${i}`
        const panelId = `${baseId}-panel-${i}`
        return (
          <div key={i}>
            <h3 className="m-0">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-cream-deep"
              >
                <span className="flex flex-col">
                  <span className="font-semibold text-ink">{item.title}</span>
                  {item.meta && <span className="text-xs text-ink-muted">{item.meta}</span>}
                </span>
                <ChevronDown
                  width={20}
                  height={20}
                  aria-hidden="true"
                  className={`flex-shrink-0 text-ink-soft transition-transform duration-200 motion-reduce:transition-none ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="px-5 pb-5 pt-0 text-sm leading-relaxed text-ink-soft"
            >
              {item.content}
            </div>
          </div>
        )
      })}
    </div>
  )
}
