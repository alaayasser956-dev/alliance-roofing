import { useState, type FormEvent } from 'react'
import { business, services } from '@/content'

const field =
  'mt-2 block w-full rounded-md border border-[#8197a8] bg-white px-4 text-base text-foreground focus-visible:border-brand focus-visible:outline-2 focus-visible:outline-offset-0'

export function QuoteForm() {
  const [sent, setSent] = useState(false)

  // The site has no backend yet, so this opens the visitor's email app with the message filled in.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const get = (key: string) => String(data.get(key) ?? '').trim()
    const body = [`Name: ${get('name')}`, `Phone: ${get('phone')}`, `Postcode: ${get('postcode')}`, `Job: ${get('job')}`, '', get('message')].join('\n')
    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(`Quote request: ${get('job')}, ${get('postcode')}`)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <form onSubmit={onSubmit} className="rounded-xl bg-white p-6 text-foreground md:p-10">
      <h3 className="text-2xl font-bold">Get a free quote</h3>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="font-semibold">
          Name
          <input name="name" required autoComplete="name" className={`${field} h-12`} />
        </label>
        <label className="font-semibold">
          Phone
          <input name="phone" type="tel" required autoComplete="tel" className={`${field} h-12`} />
        </label>
        <label className="font-semibold">
          Postcode
          <input name="postcode" required autoComplete="postal-code" className={`${field} h-12 uppercase`} />
        </label>
        <label className="font-semibold">
          Type of job
          <select name="job" className={`${field} h-12`}>
            {services.map((s) => (
              <option key={s.label}>{s.label}</option>
            ))}
            <option>Not sure</option>
          </select>
        </label>
        <label className="font-semibold sm:col-span-2">
          What’s the problem?
          <textarea name="message" rows={4} className={`${field} resize-y py-3`} />
        </label>
      </div>
      <button
        type="submit"
        className="mt-6 h-12 w-full cursor-pointer rounded-md bg-leaf px-6 text-base font-semibold transition-[background-color,transform] duration-150 ease-out hover:bg-leaf-bright active:scale-[0.98] sm:w-auto"
      >
        Email my request
      </button>
      <p role="status" className="mt-4 text-muted">
        {sent
          ? `Your email app should have opened with the details filled in. If not, call ${business.mobile.label}.`
          : 'Opens in your email app, ready to send.'}
      </p>
    </form>
  )
}
