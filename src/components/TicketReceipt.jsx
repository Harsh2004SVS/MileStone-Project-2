const TicketReceipt = ({ receipt, onReturn }) => {
  if (!receipt) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <div className="container mx-auto px-4 py-10">
          <div className="rounded-[2rem] bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/30 ring-1 ring-white/10 backdrop-blur-xl">
            <p className="text-slate-200">No ticket data found. Please return to the booking page and try again.</p>
            <button
              onClick={onReturn}
              className="mt-6 inline-flex rounded-2xl bg-cyan-500 px-6 py-3 text-white transition hover:bg-cyan-400"
            >
              Return to booking
            </button>
          </div>
        </div>
      </div>
    )
  }

  const { booking, event, availableTickets } = receipt
  const total = booking.numTickets * event.price

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="container mx-auto px-4 py-10">
        <div className="mb-8 rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10 backdrop-blur-xl animate-fade-in">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Ticket Receipt</p>
          <h1 className="mt-4 text-4xl font-semibold text-white">Booking Confirmed</h1>
          <p className="mt-3 max-w-2xl text-slate-400">A dedicated ticket page has opened for your booking. Keep this page for event details and your ticket ID.</p>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.2fr_0.85fr]">
          <div className="rounded-[2rem] bg-slate-900/90 p-8 ring-1 ring-white/10 shadow-xl shadow-slate-950/25">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Event Pass</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">{event.name}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-950/80 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Ticket ID</p>
                <p className="mt-2 text-lg font-medium text-white">{booking.ticketId}</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Tickets</p>
                <p className="mt-2 text-lg font-medium text-white">{booking.numTickets}</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Name</p>
                <p className="mt-2 text-lg font-medium text-white">{booking.name}</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Email</p>
                <p className="mt-2 text-lg font-medium text-white">{booking.email}</p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-cyan-500/10 p-5 ring-1 ring-cyan-300/20">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-100/80">Price per ticket</p>
                <p className="mt-2 text-3xl font-semibold text-white">${event.price}</p>
              </div>
              <div className="rounded-3xl bg-emerald-500/10 p-5 ring-1 ring-emerald-300/20">
                <p className="text-sm uppercase tracking-[0.3em] text-emerald-100/80">Total amount</p>
                <p className="mt-2 text-3xl font-semibold text-white">${total}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-slate-900/90 p-8 ring-1 ring-white/10 shadow-xl shadow-slate-950/25">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Event Details</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-slate-950/80 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Venue</p>
                <p className="mt-2 text-lg font-medium text-white">{event.venue}</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Date</p>
                <p className="mt-2 text-lg font-medium text-white">{event.date}</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Time</p>
                <p className="mt-2 text-lg font-medium text-white">{event.time}</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Remaining tickets</p>
                <p className="mt-2 text-lg font-medium text-white">{availableTickets}</p>
              </div>
            </div>
            <button
              onClick={onReturn}
              className="mt-8 w-full rounded-2xl bg-cyan-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Return to event booking
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TicketReceipt
