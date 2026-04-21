import { useState } from 'react'

const emailRegex = /\S+@\S+\.\S+/

const BookingForm = ({ onBook, availableTickets }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    numTickets: ''
  })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  const validate = (values) => {
    const newErrors = {}
    if (!values.name.trim()) newErrors.name = 'Name is required'
    if (!values.email.trim()) newErrors.email = 'Email is required'
    else if (!emailRegex.test(values.email)) newErrors.email = 'Use a valid email address'
    if (!values.department.trim()) newErrors.department = 'Department is required'
    if (!values.numTickets.toString().trim()) newErrors.numTickets = 'Number of tickets is required'
    else if (isNaN(values.numTickets) || values.numTickets <= 0) newErrors.numTickets = 'Must be a positive number'
    else if (parseInt(values.numTickets, 10) > availableTickets) newErrors.numTickets = 'Cannot book more tickets than available'
    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    const newForm = { ...formData, [name]: value }
    setFormData(newForm)
    if (touched[name]) {
      setErrors(validate(newForm))
    }
  }

  const handleBlur = (e) => {
    const field = e.target.name
    setTouched({ ...touched, [field]: true })
    setErrors(validate(formData))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const currentErrors = validate(formData)
    setTouched({ name: true, email: true, department: true, numTickets: true })
    setErrors(currentErrors)
    if (Object.keys(currentErrors).length === 0) {
      onBook({ ...formData, numTickets: parseInt(formData.numTickets, 10) })
      setFormData({ name: '', email: '', department: '', numTickets: '' })
      setErrors({})
      setTouched({})
    }
  }

  const handleReset = () => {
    setFormData({ name: '', email: '', department: '', numTickets: '' })
    setErrors({})
    setTouched({})
  }

  const currentErrors = validate(formData)
  const isValid = Object.keys(currentErrors).length === 0

  const fieldClass = (field) =>
    `w-full rounded-2xl border px-4 py-3 text-slate-100 outline-none transition ${errors[field] && touched[field] ? 'border-rose-400 bg-rose-50/10 text-white ring-2 ring-rose-400/20' : 'border-slate-700 bg-slate-900 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20'}`

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] bg-slate-950/90 p-8 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10 backdrop-blur-xl animate-fade-in">
      <div className="mb-6">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Secure booking</p>
        <h3 className="mt-3 text-3xl font-semibold text-white">Reserve your tickets</h3>
        <p className="mt-2 text-slate-400">Complete the form below, then submit to generate a ticket and receipt page.</p>
      </div>

      <div className="grid gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-200">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
            className={fieldClass('name')}
          />
          {errors.name && touched.name && <p className="mt-2 text-sm text-rose-400">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-200">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={fieldClass('email')}
          />
          {errors.email && touched.email && <p className="mt-2 text-sm text-rose-400">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-200">Department</label>
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            onBlur={handleBlur}
            className={fieldClass('department')}
          />
          {errors.department && touched.department && <p className="mt-2 text-sm text-rose-400">{errors.department}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-200">Number of Tickets</label>
          <input
            type="number"
            min="1"
            name="numTickets"
            value={formData.numTickets}
            onChange={handleChange}
            onBlur={handleBlur}
            className={fieldClass('numTickets')}
          />
          {errors.numTickets && touched.numTickets && <p className="mt-2 text-sm text-rose-400">{errors.numTickets}</p>}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-slate-400">Only {availableTickets} tickets left for this event.</p>
          <p className="mt-1 text-xs text-slate-500">Form will validate before booking.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleReset}
            className="rounded-2xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-white"
          >
            Reset Form
          </button>
          <button
            type="submit"
            disabled={!isValid}
            className={`rounded-2xl px-6 py-3 text-sm font-semibold transition ${isValid ? 'bg-cyan-500 text-white hover:bg-cyan-400' : 'cursor-not-allowed bg-slate-700 text-slate-400 opacity-60'}`}
          >
            Book Tickets
          </button>
        </div>
      </div>
    </form>
  )
}

export default BookingForm