import { useState, type FormEvent } from 'react'
import { business, problems } from '@/content'
import { cn } from '@/lib/utils'

const jobs = [...problems.map((p) => p.job), 'Not sure']
const field =
  'mt-2 block h-14 w-full rounded-xl border-2 border-ink/20 bg-white px-4 text-lg text-ink transition-colors hover:border-ink/40 focus:border-brand focus:outline-none focus-visible:outline-none'

export function QuoteForm({ job, onJob }: { job: string; onJob: (job: string) => void }) {
  const [sent, setSent] = useState(false)

  // The site has no backend yet, so this opens the visitor's email app with the message filled in.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const get = (key: string) => String(data.get(key) ?? '').trim()
    const body = [`Name: ${get('name')}`, `Phone: ${get('phone')}`, `Postcode: ${get('postcode')}`, `Job: ${job}`, '', get('message')].join('\n')
    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(`Survey request: ${job}, ${get('postcode')}`)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-white p-6 sm:p-9">
      <fieldset>
        <legend className="text-lg font-semibold">What needs looking at?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {jobs.map((j) => (
            <label
              key={j}
              className={cn(
                'cursor-pointer rounded-full border-2 px-4 py-2 font-semibold transition-colors duration-150 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand',
                j === job ? 'border-ink bg-ink text-white' : 'border-ink/20 hover:border-ink',
              )}
            >
              <input type="radio" name="job" value={j} checked={j === job} onChange={() => onJob(j)} className="sr-only" />
              {j}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <label className="font-semibold sm:col-span-2">
          Name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="font-semibold">
          Phone
          <input name="phone" type="tel" required autoComplete="tel" className={field} />
        </label>
        <label className="font-semibold">
          Postcode
          <input name="postcode" required autoComplete="postal-code" className={cn(field, 'uppercase')} />
        </label>
        <label className="font-semibold sm:col-span-2">
          Anything else
          <textarea name="message" rows={3} className={cn(field, 'h-auto resize-y py-3')} />
        </label>
      </div>
      <button
        type="submit"
        className="mt-7 h-16 w-full cursor-pointer rounded-full bg-ink text-xl font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-brand active:scale-[0.98]"
      >
        Email my request
      </button>
      <p role="status" className="mt-4 text-center">
        {sent ? `Your email app should have opened with the details filled in. If not, call ${business.mobile.label}.` : 'Opens in your email app, ready to send.'}
      </p>
    </form>
  )
}
