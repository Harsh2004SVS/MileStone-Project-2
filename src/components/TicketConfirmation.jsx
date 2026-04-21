import { useState, useEffect } from 'react'

const TicketConfirmation = ({ booking, event, userInfo, onClose }) => {
  const [isShowing, setIsShowing] = useState(true)
  const ticketId = booking.ticketId
  const totalPrice = booking.numTickets * event.price
  const bookingTime = new Date(booking.timestamp || new Date()).toLocaleString()

  const handleClose = () => {
    setIsShowing(false)
    setTimeout(onClose, 300)
  }

  if (!isShowing) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
      <div className="animate-in fade-in zoom-in duration-300 w-full max-w-2xl">
        {/* Ticket Card */}
        <div className="rounded-[2rem] bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900/80 shadow-2xl ring-1 ring-white/10 overflow-hidden">
          {/* Header with gradient */}
          <div className="bg-gradient-to-r from-cyan-600 to-blue-600 px-8 py-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-3xl font-bold">🎉 Booking Confirmed!</h2>
              <span className="text-4xl">✨</span>
            </div>
            <p className="text-cyan-100">Your tickets are ready. Save this confirmation.</p>
          </div>

          {/* Ticket Body */}
          <div className="p-8 space-y-6">
            {/* Event Info */}
            <div className="rounded-xl bg-slate-950/50 p-6 ring-1 ring-white/10">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-400 mb-2">Event Name</p>
                  <p className="text-2xl font-bold text-white">{event.name}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-400 mb-2">Ticket ID</p>
                  <p className="text-lg font-mono text-cyan-300 font-bold">{ticketId}</p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2 mt-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-400 mb-2">📍 Location</p>
                  <p className="text-white font-semibold">{event.location}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-400 mb-2">📅 Date & Time</p>
                  <p className="text-white font-semibold">{event.date} at {event.time}</p>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-white/10"></div>

            {/* Booking Details */}
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-lg bg-cyan-600/10 p-4 ring-1 ring-cyan-400/30 text-center">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400 mb-2">Number of Tickets</p>
                <p className="text-4xl font-bold text-cyan-300">{booking.numTickets}</p>
              </div>

              <div className="rounded-lg bg-emerald-600/10 p-4 ring-1 ring-emerald-400/30 text-center">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400 mb-2">Price per Ticket</p>
                <p className="text-4xl font-bold text-emerald-300">${event.price}</p>
              </div>

              <div className="rounded-lg bg-yellow-600/10 p-4 ring-1 ring-yellow-400/30 text-center">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400 mb-2">Total Amount</p>
                <p className="text-4xl font-bold text-yellow-300">${totalPrice}</p>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-white/10"></div>

            {/* Passenger & Booking Info */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-lg bg-slate-950/50 p-4 ring-1 ring-white/10">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400 mb-3">Booked By</p>
                <div className="space-y-2">
                  <p className="text-sm"><span className="text-slate-400">Name:</span> <span className="text-white font-semibold">{userInfo.name}</span></p>
                  <p className="text-sm"><span className="text-slate-400">Email:</span> <span className="text-cyan-300">{userInfo.email}</span></p>
                  <p className="text-sm"><span className="text-slate-400">Phone:</span> <span className="text-white">{userInfo.phone}</span></p>
                </div>
              </div>

              <div className="rounded-lg bg-slate-950/50 p-4 ring-1 ring-white/10">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400 mb-3">Booking Details</p>
                <div className="space-y-2">
                  <p className="text-sm"><span className="text-slate-400">Department:</span> <span className="text-white font-semibold">{booking.department}</span></p>
                  <p className="text-sm"><span className="text-slate-400">Booked On:</span> <span className="text-white">{bookingTime}</span></p>
                  <p className="text-sm"><span className="text-slate-400">Status:</span> <span className="text-emerald-400 font-semibold">✓ Confirmed</span></p>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-white/10"></div>

            {/* QR Code Placeholder */}
            <div className="flex justify-center">
              <div className="rounded-lg bg-white p-4 w-40 h-40 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-sm text-slate-700 font-semibold mb-2">🎫</p>
                  <p className="text-xs text-slate-600">Scan at Entry</p>
                  <p className="text-xs text-slate-600 mt-1 font-mono">{ticketId.slice(0, 8)}</p>
                </div>
              </div>
            </div>

            {/* Important Notes */}
            <div className="rounded-lg bg-amber-600/10 p-4 ring-1 ring-amber-400/30">
              <p className="text-sm text-amber-300 font-semibold mb-2">⚠️ Important Notes:</p>
              <ul className="text-xs text-amber-200 space-y-1">
                <li>• Please keep this confirmation for entry</li>
                <li>• Arrive at least 30 minutes before the event</li>
                <li>• Bring a valid ID for verification</li>
                <li>• Confirmation email has been sent to {userInfo.email}</li>
              </ul>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={handleClose}
                className="flex-1 rounded-lg bg-cyan-600/30 px-6 py-3 font-semibold text-cyan-300 ring-1 ring-cyan-400/30 hover:bg-cyan-600/40 transition"
              >
                Continue Booking
              </button>
              <button
                onClick={() => window.print()}
                className="flex-1 rounded-lg bg-slate-900/50 px-6 py-3 font-semibold text-slate-300 ring-1 ring-white/10 hover:bg-slate-900/70 transition"
              >
                🖨️ Print Ticket
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-slate-950/50 px-8 py-4 border-t border-white/10 flex justify-between items-center">
            <p className="text-xs text-slate-500">Ticket Hub © 2024</p>
            <button
              onClick={handleClose}
              className="text-slate-400 hover:text-slate-200 transition"
            >
              ✕
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TicketConfirmation
