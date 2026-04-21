import { useState, useEffect } from 'react'

const Dashboard = ({ bookingHistory, event, availableTickets }) => {
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalTicketsSold: 0,
    revenue: 0,
    averageTicketsPerBooking: 0
  })

  useEffect(() => {
    if (bookingHistory.length > 0 && event) {
      const totalBookings = bookingHistory.length
      const totalTicketsSold = bookingHistory.reduce((sum, booking) => sum + booking.numTickets, 0)
      const revenue = totalTicketsSold * event.price
      const averageTicketsPerBooking = (totalTicketsSold / totalBookings).toFixed(2)

      setStats({
        totalBookings,
        totalTicketsSold,
        revenue,
        averageTicketsPerBooking
      })
    }
  }, [bookingHistory, event])

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900/80 p-6 shadow-[0_40px_120px_rgba(15,23,42,0.35)] backdrop-blur-xl ring-1 ring-white/10">
        <h2 className="text-2xl font-semibold tracking-tight text-white">Dashboard Analytics</h2>
        <p className="mt-2 text-slate-400">Real-time booking statistics and insights</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Bookings */}
        <div className="rounded-[1.5rem] bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20 ring-1 ring-white/10 backdrop-blur-xl transition hover:ring-cyan-400/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Total Bookings</p>
              <p className="mt-3 text-4xl font-bold text-white">{stats.totalBookings}</p>
            </div>
            <div className="rounded-full bg-cyan-500/10 p-4 text-2xl">📅</div>
          </div>
          <p className="mt-4 text-xs text-slate-500">Active reservations</p>
        </div>

        {/* Total Tickets Sold */}
        <div className="rounded-[1.5rem] bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20 ring-1 ring-white/10 backdrop-blur-xl transition hover:ring-emerald-400/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Tickets Sold</p>
              <p className="mt-3 text-4xl font-bold text-emerald-300">{stats.totalTicketsSold}</p>
            </div>
            <div className="rounded-full bg-emerald-500/10 p-4 text-2xl">🎟️</div>
          </div>
          <p className="mt-4 text-xs text-slate-500">Out of {event?.totalTickets || 0}</p>
        </div>

        {/* Revenue */}
        <div className="rounded-[1.5rem] bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20 ring-1 ring-white/10 backdrop-blur-xl transition hover:ring-yellow-400/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Revenue</p>
              <p className="mt-3 text-4xl font-bold text-yellow-300">${stats.revenue}</p>
            </div>
            <div className="rounded-full bg-yellow-500/10 p-4 text-2xl">💰</div>
          </div>
          <p className="mt-4 text-xs text-slate-500">Total generated</p>
        </div>

        {/* Avg Tickets per Booking */}
        <div className="rounded-[1.5rem] bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20 ring-1 ring-white/10 backdrop-blur-xl transition hover:ring-purple-400/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Avg per Booking</p>
              <p className="mt-3 text-4xl font-bold text-purple-300">{stats.averageTicketsPerBooking}</p>
            </div>
            <div className="rounded-full bg-purple-500/10 p-4 text-2xl">📊</div>
          </div>
          <p className="mt-4 text-xs text-slate-500">Per transaction</p>
        </div>
      </div>

      {/* Availability Status */}
      <div className="rounded-[2rem] bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20 ring-1 ring-white/10 backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Ticket Availability</p>
        <div className="mt-4 space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-white font-semibold">Available Tickets</span>
              <span className="text-cyan-300">{availableTickets} / {event?.totalTickets || 0}</span>
            </div>
            <div className="w-full bg-slate-950/80 rounded-full h-3 overflow-hidden ring-1 ring-white/10">
              <div 
                className="bg-gradient-to-r from-cyan-500 to-cyan-400 h-full transition-all duration-300"
                style={{ width: `${((event?.totalTickets - availableTickets) / event?.totalTickets) * 100 || 0}%` }}
              ></div>
            </div>
          </div>
          <p className="text-sm text-slate-400">
            {((event?.totalTickets - availableTickets) / event?.totalTickets) * 100 || 0}% sold
          </p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="rounded-[2rem] bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20 ring-1 ring-white/10 backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Recent Bookings</p>
        {bookingHistory.length === 0 ? (
          <p className="mt-4 text-slate-400">No bookings yet</p>
        ) : (
          <div className="mt-4 space-y-3 max-h-96 overflow-y-auto">
            {bookingHistory.slice(0, 10).map((booking, index) => (
              <div key={booking.ticketId || index} className="rounded-2xl bg-slate-950/80 p-4 ring-1 ring-white/10 hover:ring-cyan-400/30 transition">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <p className="font-semibold text-white">{booking.name}</p>
                    <p className="text-xs text-slate-400 mt-1">ID: {booking.ticketId}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-cyan-300">{booking.numTickets} tickets</p>
                    <p className="text-xs text-slate-400 mt-1">{new Date(booking.timestamp).toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
