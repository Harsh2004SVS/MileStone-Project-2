import React from 'react'

const EventDetails = ({ event, countdown }) => {
  return (
    <div className="rounded-[2rem] bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/30 ring-1 ring-white/10 backdrop-blur-xl animate-fade-in">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Event overview</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">{event.name}</h2>
        </div>
        <div className="rounded-3xl bg-slate-950/80 px-4 py-3 text-center text-slate-200 ring-1 ring-white/10">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Tickets left</p>
          <p className="mt-2 text-3xl font-semibold text-cyan-300">{event.availableTickets}</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-slate-950/70 p-5 text-slate-100 ring-1 ring-white/10">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Department</p>
          <p className="mt-2 text-lg font-medium text-white">{event.department}</p>
        </div>
        <div className="rounded-3xl bg-slate-950/70 p-5 text-slate-100 ring-1 ring-white/10">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Venue</p>
          <p className="mt-2 text-lg font-medium text-white">{event.venue}</p>
        </div>
        <div className="rounded-3xl bg-slate-950/70 p-5 text-slate-100 ring-1 ring-white/10">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Date</p>
          <p className="mt-2 text-lg font-medium text-white">{event.date}</p>
        </div>
        <div className="rounded-3xl bg-slate-950/70 p-5 text-slate-100 ring-1 ring-white/10">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Time</p>
          <p className="mt-2 text-lg font-medium text-white">{event.time}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-cyan-500/10 p-5 text-cyan-100 ring-1 ring-cyan-300/20">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Ticket Price</p>
          <p className="mt-2 text-3xl font-semibold">${event.price}</p>
        </div>
        <div className="rounded-3xl bg-emerald-500/10 p-5 text-emerald-100 ring-1 ring-emerald-300/20">
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-200">Current availability</p>
          <p className="mt-2 text-3xl font-semibold">{event.availableTickets}</p>
        </div>
      </div>

      <div className="mt-6 rounded-3xl bg-slate-950/80 p-5 text-slate-100 ring-1 ring-white/10">
        <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Event starts in</p>
        <p className="mt-2 text-xl font-semibold text-cyan-300">{countdown}</p>
      </div>
    </div>
  )
}

export default EventDetails