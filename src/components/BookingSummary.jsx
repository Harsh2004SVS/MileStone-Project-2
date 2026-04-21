const BookingSummary = ({ booking, event, onReset }) => {
  const total = booking.numTickets * event.price

  return (
    <div className="rounded-[2rem] bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/30 ring-1 ring-white/10 backdrop-blur-xl animate-fade-in">
      <div className="mb-6 rounded-3xl bg-cyan-500/10 p-5 text-cyan-100 ring-1 ring-cyan-300/20">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-100/80">Booking Confirmed</p>
        <h3 className="mt-3 text-3xl font-semibold text-white">Your tickets are reserved</h3>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-slate-950/80 p-5 text-slate-200 ring-1 ring-white/10">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Ticket ID</p>
          <p className="mt-2 text-lg font-medium text-white">{booking.ticketId}</p>
        </div>
        <div className="rounded-3xl bg-slate-950/80 p-5 text-slate-200 ring-1 ring-white/10">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Total Amount</p>
          <p className="mt-2 text-lg font-medium text-white">${total}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-slate-950/80 p-5 text-slate-200 ring-1 ring-white/10">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Name</p>
          <p className="mt-2 text-lg font-medium text-white">{booking.name}</p>
        </div>
        <div className="rounded-3xl bg-slate-950/80 p-5 text-slate-200 ring-1 ring-white/10">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Email</p>
          <p className="mt-2 text-lg font-medium text-white">{booking.email}</p>
        </div>
        <div className="rounded-3xl bg-slate-950/80 p-5 text-slate-200 ring-1 ring-white/10">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Department</p>
          <p className="mt-2 text-lg font-medium text-white">{booking.department}</p>
        </div>
        <div className="rounded-3xl bg-slate-950/80 p-5 text-slate-200 ring-1 ring-white/10">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Event</p>
          <p className="mt-2 text-lg font-medium text-white">{event.name}</p>
        </div>
      </div>

      <button
        onClick={onReset}
        className="mt-8 w-full rounded-2xl bg-white px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-slate-100"
      >
        Book Another Ticket
      </button>
    </div>
  )
}

export default BookingSummary