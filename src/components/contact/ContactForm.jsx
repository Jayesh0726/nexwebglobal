import { useId, useRef, useState } from 'react'
import '../../styles/contact.css'

const projectOptions = [
  ['website', 'A standout website'],
  ['ecommerce', 'An ecommerce experience'],
  ['web-app', 'A web application'],
  ['mobile-app', 'A mobile application'],
  ['saas', 'A SaaS product'],
  ['ui-ux', 'UI/UX & product design'],
  ['ai-automation', 'AI & business automation'],
  ['cloud-devops', 'Cloud infrastructure & DevOps'],
  ['other', 'Something else'],
]
const budgetOptions = [
  ['under-1l', 'Under ₹1 lakh'],
  ['1l-3l', '₹1–3 lakh'],
  ['3l-5l', '₹3–5 lakh'],
  ['5l-plus', '₹5 lakh and above'],
  ['discuss', 'Let’s work it out together'],
]
const initialValues = { name: '', email: '', company: '', projectType: '', budget: '', message: '', consent: false, website: '' }

function validate(values) {
  const errors = {}
  if (!values.name.trim() || values.name.trim().length > 120) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()) || values.email.trim().length > 254) errors.email = 'Please enter a valid email address.'
  if (values.company.trim().length > 160) errors.company = 'Please use fewer than 160 characters.'
  if (!projectOptions.some(([value]) => value === values.projectType)) errors.projectType = 'Choose the type of project you have in mind.'
  if (values.budget && !budgetOptions.some(([value]) => value === values.budget)) errors.budget = 'Please choose a listed budget range.'
  if (values.message.trim().length < 20 || values.message.trim().length > 5000) errors.message = 'Tell us a little more, using 20–5,000 characters.'
  if (!values.consent) errors.consent = 'Please agree before submitting your inquiry.'
  return errors
}

function ArrowIcon({ down = false }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"><path d={down ? 'M12 4v15m-6-6 6 6 6-6' : 'M5 12h14m-6-6 6 6-6 6'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

export default function ContactForm({ compact = false, className = '' }) {
  const formId = useId()
  const formRef = useRef(null)
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')
  const [receipt, setReceipt] = useState(null)
  const fieldId = (name) => `${formId}-${name}`

  function update(event) {
    const { name, value, checked, type } = event.target
    const next = { ...values, [name]: type === 'checkbox' ? checked : value }
    setValues(next)
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: validate(next)[name] }))
    if (status === 'error') {
      setStatus('idle')
      setFeedback('')
    }
  }

  function onBlur(event) {
    const { name } = event.target
    setErrors((previous) => ({ ...previous, [name]: validate(values)[name] }))
  }

  function focusFirstError(nextErrors) {
    const first = Object.keys(nextErrors).find((key) => nextErrors[key])
    if (first) formRef.current?.elements.namedItem(first)?.focus()
  }

  async function submit(event) {
    event.preventDefault()
    if (status === 'submitting') return
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setFeedback('A few details need your attention.')
      setStatus('invalid')
      focusFirstError(nextErrors)
      return
    }
    setStatus('submitting')
    setFeedback('')
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 20_000)
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
        signal: controller.signal,
      })
      let result
      try {
        result = await response.json()
      } catch {
        throw new Error('The project inbox is unavailable. Please try again shortly.')
      }
      if (!response.ok || !result.ok || !result.id) {
        if (result.errors) {
          setErrors(result.errors)
          focusFirstError(result.errors)
        }
        throw new Error(result.message || 'Your inquiry could not be saved. Please try again.')
      }
      setReceipt({ ...result, values: { ...values } })
      setStatus('success')
      window.requestAnimationFrame(() => formRef.current?.querySelector('[data-success-heading]')?.focus())
    } catch (error) {
      setStatus('error')
      setFeedback(error.name === 'AbortError' ? 'The connection took too long. Please try again.' : error.message)
    } finally {
      window.clearTimeout(timeout)
    }
  }

  function downloadBrief() {
    if (!receipt) return
    const saved = receipt.values
    const text = [
      'NEXWEBGLOBAL — PROJECT BRIEF',
      `Reference: ${receipt.id}`,
      `Saved: ${receipt.createdAt}`,
      '',
      `Name: ${saved.name.trim()}`,
      `Email: ${saved.email.trim()}`,
      `Company: ${saved.company.trim() || 'Not provided'}`,
      `Project: ${projectOptions.find(([value]) => value === saved.projectType)?.[1]}`,
      `Budget: ${budgetOptions.find(([value]) => value === saved.budget)?.[1] || 'To be discussed'}`,
      '',
      saved.message.trim(),
      '',
      'Saved to the local demo inbox. No email has been sent.',
    ].join('\n')
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `nexwebglobal-brief-${receipt.id.slice(0, 8)}.txt`
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  function resetForm() {
    setValues(initialValues)
    setErrors({})
    setFeedback('')
    setReceipt(null)
    setStatus('idle')
    window.requestAnimationFrame(() => formRef.current?.elements.namedItem('name')?.focus())
  }

  function errorFor(name) {
    return errors[name] ? <span id={`${fieldId(name)}-error`} className="inquiry-field__error">{errors[name]}</span> : null
  }

  function inputProps(name) {
    return {
      id: fieldId(name), name, value: values[name], onChange: update, onBlur,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `${fieldId(name)}-error` : undefined,
    }
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate className={`inquiry-form ${compact ? 'inquiry-form--compact' : ''} ${className}`} aria-label="Start a project" aria-busy={status === 'submitting'}>
      {status === 'success' ? (
        <div className="inquiry-success" role="status">
          <span className="inquiry-success__icon" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
          <p className="inquiry-form__eyebrow">A GREAT START</p>
          <h3 data-success-heading tabIndex={-1}>Your brief is saved.</h3>
          <p>Your idea has a place to begin. A copy is stored in the local demo inbox; no email has been sent.</p>
          <p className="inquiry-success__reference">REFERENCE / {receipt.id.slice(0, 8).toUpperCase()}</p>
          <button type="button" className="inquiry-submit" onClick={downloadBrief}>Download your brief <ArrowIcon down /></button>
          <button type="button" className="inquiry-reset" onClick={resetForm}>Have another idea? Start a new brief <span aria-hidden="true">↗</span></button>
        </div>
      ) : (
        <>
          <div className="inquiry-form__intro"><p className="inquiry-form__eyebrow">YOUR NEXT CHAPTER</p><h3>Tell us what you’re imagining.</h3><p>A little context goes a long way. Fields marked <span aria-hidden="true">*</span> are required.</p></div>
          <div className="inquiry-form__grid">
            <div className="inquiry-field"><label htmlFor={fieldId('name')}>Your name <span aria-hidden="true">*</span></label><input {...inputProps('name')} type="text" placeholder="Alex Morgan" autoComplete="name" maxLength={120} required />{errorFor('name')}</div>
            <div className="inquiry-field"><label htmlFor={fieldId('email')}>Work email <span aria-hidden="true">*</span></label><input {...inputProps('email')} type="email" placeholder="alex@company.com" autoComplete="email" maxLength={254} required />{errorFor('email')}</div>
            <div className="inquiry-field inquiry-field--full"><label htmlFor={fieldId('company')}>Company <span className="inquiry-field__optional">(optional)</span></label><input {...inputProps('company')} type="text" placeholder="Your company or ambitious new venture" autoComplete="organization" maxLength={160} />{errorFor('company')}</div>
            <div className="inquiry-field"><label htmlFor={fieldId('projectType')}>I’m looking for <span aria-hidden="true">*</span></label><div className="inquiry-select"><select {...inputProps('projectType')} required><option value="" disabled>Select a project type</option>{projectOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select><span aria-hidden="true">⌄</span></div>{errorFor('projectType')}</div>
            <div className="inquiry-field"><label htmlFor={fieldId('budget')}>Estimated budget <span className="inquiry-field__optional">(optional)</span></label><div className="inquiry-select"><select {...inputProps('budget')}><option value="">Select a budget range</option>{budgetOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select><span aria-hidden="true">⌄</span></div>{errorFor('budget')}</div>
            <div className="inquiry-field inquiry-field--full"><label htmlFor={fieldId('message')}>A little about your project <span aria-hidden="true">*</span></label><textarea {...inputProps('message')} placeholder="The idea, the challenge, the big what-if. We’re listening." rows={4} minLength={20} maxLength={5000} required />{errorFor('message')}</div>
          </div>
          <div className="inquiry-honeypot" aria-hidden="true"><label htmlFor={fieldId('website')}>Leave this field empty</label><input id={fieldId('website')} name="website" value={values.website} onChange={update} autoComplete="off" tabIndex={-1} /></div>
          <div className="inquiry-consent"><input id={fieldId('consent')} name="consent" type="checkbox" checked={values.consent} onChange={update} onBlur={onBlur} required aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? `${fieldId('consent')}-error` : undefined} /><label htmlFor={fieldId('consent')}>I agree to the <a href="/privacy">Privacy Policy</a> and consent to my details being stored for this inquiry.</label></div>
          {errorFor('consent')}
          <div className="inquiry-form__footer"><button className="inquiry-submit" type="submit" disabled={status === 'submitting'}>{status === 'submitting' ? <>Saving your brief<span className="inquiry-spinner" aria-hidden="true" /></> : <>Let’s make it happen <ArrowIcon /></>}</button><p className="inquiry-preview-note">DEMO INBOX <span>Submissions are saved locally. No email is sent.</span></p></div>
          <p className={`inquiry-form__feedback ${feedback ? 'inquiry-form__feedback--visible' : ''}`} role={status === 'error' || status === 'invalid' ? 'alert' : 'status'}>{feedback}</p>
        </>
      )}
    </form>
  )
}
