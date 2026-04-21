import { useState } from 'react'

const AdminPortal = ({ event, bookingHistory, onEventUpdate }) => {
  const [editMode, setEditMode] = useState(false)
  const [eventData, setEventData] = useState(event || {})
  const [saveMessage, setSaveMessage] = useState('')

  const handleEventChange = (field, value) => {
    setEventData({ ...eventData, [field]: value })
  }

  const handleSaveEvent = () => {
    localStorage.setItem('eventData', JSON.stringify(eventData))
    setSaveMessage('Event updated successfully!')
    setTimeout(() => setSaveMessage(''), 3000)
    setEditMode(false)
    onEventUpdate(eventData)
  }

  const totalTickets = event?.totalTickets || 0
  const soldTickets = totalTickets - (event?.availableTickets || 0)
  const fillPercentage = (soldTickets / totalTickets) * 100

  const exportBookings = () => {
    const csv = [
      ['Ticket ID', 'Name', 'Email', 'Department', 'Tickets', 'Booked Date', 'Booked Time'],
      ...bookingHistory.map(b => {
        const date = new Date(b.timestamp)
        return [
          b.ticketId,
          b.name,
          b.email,
          b.department,
          b.numTickets,
          date.toLocaleDateString(),
          date.toLocaleTimeString()
        ]
      })
    ]
    const csvContent = csv.map(row => row.map(cell => `"${cell}"`).join(',')).join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `bookings-${new Date().toISOString().split('T')[0]}.csv`
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] bg-gradient-to-br from-red-900 via-slate-950 to-slate-900/80 p-6 shadow-[0_40px_120px_rgba(15,23,42,0.35)] backdrop-blur-xl ring-1 ring-white/10">
        <h2 className="text-2xl font-semibold tracking-tight text-white">Admin Portal</h2>
        <p className="mt-2 text-slate-400">Manage events and view all bookings</p>
      </div>

      {saveMessage && (
        <div className="fixed right-4 top-4 z-50 animate-toast rounded-3xl bg-emerald-600/95 px-6 py-4 text-sm font-semibold text-white shadow-2xl shadow-emerald-500/20">
          {saveMessage}
        </div>
      )}

      {/* Event Management */}
      <div className="rounded-[2rem] bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20 ring-1 ring-white/10 backdrop-blur-xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white">Event Management</h3>
          <button
            onClick={() => setEditMode(!editMode)}
            className="rounded-lg bg-cyan-600/20 px-4 py-2 text-sm font-semibold text-cyan-300 ring-1 ring-cyan-400/30 hover:bg-cyan-600/30 transition"
          >
            {editMode ? '✕ Cancel' : '✏️ Edit'}
          </button>
        </div>

        {editMode ? (
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm uppercase tracking-[0.35em] text-slate-400 mb-2">Event Name</label>
                <input
                  type="text"
                  value={eventData.name || ''}
                  onChange={(e) => handleEventChange('name', e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-2 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>
              <div>
                <label className="block text-sm uppercase tracking-[0.35em] text-slate-400 mb-2">Location</label>
                <input
                  type="text"
                  value={eventData.location || ''}
                  onChange={(e) => handleEventChange('location', e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-2 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>
              <div>
                <label className="block text-sm uppercase tracking-[0.35em] text-slate-400 mb-2">Date</label>
                <input
                  type="date"
                  value={eventData.date || ''}
                  onChange={(e) => handleEventChange('date', e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-2 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>
              <div>
                <label className="block text-sm uppercase tracking-[0.35em] text-slate-400 mb-2">Time</label>
                <input
                  type="time"
                  value={eventData.time || ''}
                  onChange={(e) => handleEventChange('time', e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-2 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>
              <div>
                <label className="block text-sm uppercase tracking-[0.35em] text-slate-400 mb-2">Ticket Price</label>
                <input
                  type="number"
                  value={eventData.price || 0}
                  onChange={(e) => handleEventChange('price', parseFloat(e.target.value))}
                  className="w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-2 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>
              <div>
                <label className="block text-sm uppercase tracking-[0.35em] text-slate-400 mb-2">Total Tickets</label>
                <input
                  type="number"
                  value={eventData.totalTickets || 0}
                  onChange={(e) => handleEventChange('totalTickets', parseInt(e.target.value))}
                  className="w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-2 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm uppercase tracking-[0.35em] text-slate-400 mb-2">Description</label>
              <textarea
                value={eventData.description || ''}
                onChange={(e) => handleEventChange('description', e.target.value)}
                rows="4"
                className="w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-2 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>
            <button
              onClick={handleSaveEvent}
              className="w-full rounded-lg bg-emerald-600/30 px-4 py-3 font-semibold text-emerald-300 ring-1 ring-emerald-400/30 hover:bg-emerald-600/40 transition"
            >
              💾 Save Changes
            </button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Event Name</p>
              <p className="mt-2 text-lg font-semibold text-white">{eventData.name}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Location</p>
              <p className="mt-2 text-lg font-semibold text-white">{eventData.location}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Date & Time</p>
              <p className="mt-2 text-lg font-semibold text-white">{eventData.date} at {eventData.time}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Ticket Price</p>
              <p className="mt-2 text-lg font-semibold text-white">${eventData.price}</p>
            </div>
          </div>
        )}
      </div>

      {/* Inventory Status */}
      <div className="rounded-[2rem] bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20 ring-1 ring-white/10 backdrop-blur-xl">
        <h3 className="text-xl font-semibold text-white mb-6">Inventory Status</h3>
        <div className="grid gap-4 md:grid-cols-4">
          <div className="rounded-[1.5rem] bg-slate-950/50 p-4 ring-1 ring-white/10">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Total Capacity</p>
            <p className="mt-2 text-3xl font-bold text-cyan-300">{totalTickets}</p>
          </div>
          <div className="rounded-[1.5rem] bg-slate-950/50 p-4 ring-1 ring-white/10">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Sold</p>
            <p className="mt-2 text-3xl font-bold text-emerald-300">{soldTickets}</p>
          </div>
          <div className="rounded-[1.5rem] bg-slate-950/50 p-4 ring-1 ring-white/10">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Available</p>
            <p className="mt-2 text-3xl font-bold text-yellow-300">{event?.availableTickets || 0}</p>
          </div>
          <div className="rounded-[1.5rem] bg-slate-950/50 p-4 ring-1 ring-white/10">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Fill Rate</p>
            <p className="mt-2 text-3xl font-bold text-purple-300">{fillPercentage.toFixed(1)}%</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="w-full bg-slate-950/80 rounded-full h-4 overflow-hidden ring-1 ring-white/10">
            <div 
              className="bg-gradient-to-r from-cyan-500 to-emerald-500 h-full transition-all duration-300"
              style={{ width: `${fillPercentage}%` }}
            ></div>
          </div>
          <p className="mt-2 text-sm text-slate-400">Tickets sold: {soldTickets} / {totalTickets}</p>
        </div>
      </div>

      {/* Bookings Summary */}
      <div className="rounded-[2rem] bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20 ring-1 ring-white/10 backdrop-blur-xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white">Bookings Summary</h3>
          <button
            onClick={exportBookings}
            className="rounded-lg bg-purple-600/20 px-4 py-2 text-sm font-semibold text-purple-300 ring-1 ring-purple-400/30 hover:bg-purple-600/30 transition"
          >
            📥 Export CSV
          </button>
        </div>

        {bookingHistory.length === 0 ? (
          <p className="text-slate-400">No bookings yet</p>
        ) : (
          <div className="space-y-2 max-h-96 overflow-y-auto">
            <div className="grid gap-4 md:grid-cols-5 text-sm text-slate-400 mb-4 pb-4 border-b border-white/10">
              <div>Name</div>
              <div>Email</div>
              <div>Tickets</div>
              <div>Booked</div>
              <div>Department</div>
            </div>
            {bookingHistory.map((booking) => {
              const bookingDate = new Date(booking.timestamp)
              return (
                <div key={booking.ticketId} className="grid gap-4 md:grid-cols-5 text-sm p-3 rounded-lg hover:bg-slate-950/50 transition">
                  <div className="text-white font-semibold">{booking.name}</div>
                  <div className="text-cyan-300 truncate">{booking.email}</div>
                  <div className="text-emerald-300">{booking.numTickets}</div>
                  <div className="text-slate-400 text-xs">{bookingDate.toLocaleString()}</div>
                  <div className="text-purple-300">{booking.department}</div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Statistics */}
      <div className="grid gap-4 md:grid-cols-3 rounded-[2rem] overflow-hidden">
        <div className="rounded-[1.5rem] bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20 ring-1 ring-white/10 backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Total Bookings</p>
          <p className="mt-3 text-4xl font-bold text-cyan-300">{bookingHistory.length}</p>
        </div>
        <div className="rounded-[1.5rem] bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20 ring-1 ring-white/10 backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Total Revenue</p>
          <p className="mt-3 text-4xl font-bold text-yellow-300">
            ${(bookingHistory.reduce((sum, b) => sum + b.numTickets, 0) * (eventData.price || 0)).toFixed(2)}
          </p>
        </div>
        <div className="rounded-[1.5rem] bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20 ring-1 ring-white/10 backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Avg Booking Size</p>
          <p className="mt-3 text-4xl font-bold text-emerald-300">
            {bookingHistory.length > 0 
              ? (bookingHistory.reduce((sum, b) => sum + b.numTickets, 0) / bookingHistory.length).toFixed(2)
              : '0'
            }
          </p>
        </div>
      </div>
    </div>
  )
}

export default AdminPortal
