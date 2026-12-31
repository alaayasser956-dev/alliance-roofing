import { useState, type FormEvent } from 'react'
import { business, services } from '@/content'

const field =
  'mt-1 block h-13 w-full rounded-none border-0 border-b border-white/45 bg-transparent px-0 text-lg text-white transition-colors focus:border-leaf focus:outline-none focus-visible:outline-none focus-visible:shadow-[0_1px_0_var(--color-leaf)]'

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
    <form onSubmit={onSubmit}>
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <label className="font-medium text-white/80">
          Name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="font-medium text-white/80">
          Phone
          <input name="phone" type="tel" required autoComplete="tel" className={field} />
        </label>
        <label className="font-medium text-white/80">
          Postcode
          <input name="postcode" required autoComplete="postal-code" className={`${field} uppercase`} />
        </label>
        <label className="font-medium text-white/80">
          Type of job
          <select name="job" className={`${field} [&>option]:text-ink`}>
            {services.map((s) => (
              <option key={s.title}>{s.title}</option>
            ))}
            <option>Not sure</option>
          </select>
        </label>
        <label className="font-medium text-white/80 sm:col-span-2">
          What’s the problem?
          <textarea name="message" rows={3} className={`${field} h-auto resize-y py-3`} />
        </label>
      </div>
      <button
        type="submit"
        className="mt-9 h-14 w-full cursor-pointer bg-leaf px-8 text-lg font-semibold text-ink transition-[background-color,transform] duration-150 ease-out hover:bg-leaf-bright active:scale-[0.98] sm:w-auto"
      >
        Email my request
      </button>
      <p role="status" className="mt-4 text-white/75">
        {sent
          ? `Your email app should have opened with the details filled in. If not, call ${business.mobile.label}.`
          : 'Opens in your email app, ready to send.'}
      </p>
    </form>
  )
}
