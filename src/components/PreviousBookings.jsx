import { useState } from 'react'

const PreviousBookings = ({ bookingHistory, event }) => {
  const [filterDepartment, setFilterDepartment] = useState('')
  const [sortBy, setSortBy] = useState('date')

  const filteredBookings = bookingHistory.filter(booking => 
    !filterDepartment || booking.department.toLowerCase().includes(filterDepartment.toLowerCase())
  )

  const sortedBookings = [...filteredBookings].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(b.timestamp) - new Date(a.timestamp)
      case 'name':
        return a.name.localeCompare(b.name)
      case 'tickets':
        return b.numTickets - a.numTickets
      default:
        return 0
    }
  })

  const departments = [...new Set(bookingHistory.map(b => b.department))].sort()

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900/80 p-6 shadow-[0_40px_120px_rgba(15,23,42,0.35)] backdrop-blur-xl ring-1 ring-white/10">
        <h2 className="text-2xl font-semibold tracking-tight text-white">Previous Bookings</h2>
        <p className="mt-2 text-slate-400">Complete history of all ticket bookings with timestamps</p>
      </div>

      {/* Filters and Sorting */}
      <div className="rounded-[2rem] bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20 ring-1 ring-white/10 backdrop-blur-xl">
        <div className="grid gap-4 md:grid-cols-2">
          {/* Department Filter */}
          <div>
            <label className="block text-sm uppercase tracking-[0.35em] text-slate-400 mb-2">
              Filter by Department
            </label>
            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-2 text-white placeholder-slate-500 transition focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
            >
              <option value="">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-sm uppercase tracking-[0.35em] text-slate-400 mb-2">
              Sort by
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-2 text-white placeholder-slate-500 transition focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
            >
              <option value="date">Latest First</option>
              <option value="name">Name (A-Z)</option>
              <option value="tickets">Most Tickets</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {sortedBookings.length === 0 ? (
          <div className="rounded-[2rem] bg-slate-900/90 p-8 text-center shadow-xl shadow-slate-950/20 ring-1 ring-white/10 backdrop-blur-xl">
            <p className="text-slate-400 text-lg">No bookings found</p>
          </div>
        ) : (
          <>
            <div className="text-sm text-slate-400 mb-2">
              Showing {sortedBookings.length} booking{sortedBookings.length !== 1 ? 's' : ''}
            </div>
            {sortedBookings.map((booking, index) => {
              const bookingDate = new Date(booking.timestamp)
              return (
                <div 
                  key={booking.ticketId || index} 
                  className="rounded-[1.5rem] bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20 ring-1 ring-white/10 backdrop-blur-xl hover:ring-cyan-400/50 transition"
                >
                  <div className="grid gap-6 md:grid-cols-5 md:items-center">
                    {/* Ticket ID & Name */}
                    <div className="md:col-span-2">
                      <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/80">Ticket ID</p>
                      <p className="mt-2 font-semibold text-white text-lg">{booking.ticketId}</p>
                      <p className="mt-3 text-sm text-slate-400">Booked by: <span className="text-slate-200">{booking.name}</span></p>
                    </div>

                    {/* Booking Details */}
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Details</p>
                      <div className="mt-2 space-y-2 text-sm">
                        <p><span className="text-slate-400">Department:</span> <span className="text-white font-semibold">{booking.department}</span></p>
                        <p><span className="text-slate-400">Tickets:</span> <span className="text-emerald-300 font-semibold">{booking.numTickets}</span></p>
                      </div>
                    </div>

                    {/* Date & Time */}
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Booked On</p>
                      <div className="mt-2 space-y-1 text-sm">
                        <p className="text-white font-semibold">{bookingDate.toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'short', 
                          day: 'numeric' 
                        })}</p>
                        <p className="text-slate-400">{bookingDate.toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit',
                          second: '2-digit'
                        })}</p>
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Email</p>
                      <p className="mt-2 text-sm text-cyan-300 break-all">{booking.email}</p>
                    </div>
                  </div>

                  {/* Revenue Info */}
                  <div className="mt-4 border-t border-white/10 pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 text-sm">Estimated Revenue:</span>
                      <span className="text-yellow-300 font-bold text-lg">${(booking.numTickets * (event?.price || 0)).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </>
        )}
      </div>

      {/* Summary Stats */}
      {sortedBookings.length > 0 && (
        <div className="grid gap-4 md:grid-cols-3 mt-8">
          <div className="rounded-[1.5rem] bg-slate-900/90 p-4 ring-1 ring-white/10 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Total Bookings</p>
            <p className="mt-2 text-3xl font-bold text-cyan-300">{sortedBookings.length}</p>
          </div>
          <div className="rounded-[1.5rem] bg-slate-900/90 p-4 ring-1 ring-white/10 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Total Tickets</p>
            <p className="mt-2 text-3xl font-bold text-emerald-300">{sortedBookings.reduce((sum, b) => sum + b.numTickets, 0)}</p>
          </div>
          <div className="rounded-[1.5rem] bg-slate-900/90 p-4 ring-1 ring-white/10 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Total Revenue</p>
            <p className="mt-2 text-3xl font-bold text-yellow-300">${(sortedBookings.reduce((sum, b) => sum + b.numTickets, 0) * (event?.price || 0)).toFixed(2)}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default PreviousBookings
