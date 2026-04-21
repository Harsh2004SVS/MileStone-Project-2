import { useState, useEffect } from 'react'
import EventDetails from './components/EventDetails'
import BookingForm from './components/BookingForm'
import BookingSummary from './components/BookingSummary'
import TicketReceipt from './components/TicketReceipt'
import Dashboard from './components/Dashboard'
import AdminPortal from './components/AdminPortal'
import PreviousBookings from './components/PreviousBookings'
import AuthPage from './components/AuthPage'
import Sidebar from './components/Sidebar'
import EventCard from './components/EventCard'
import TicketConfirmation from './components/TicketConfirmation'

const EVENTS_DATA = [
  {
    id: 1,
    name: 'Tech Fest 2024',
    location: 'Main Auditorium',
    date: '2024-12-25',
    time: '10:00',
    price: 500,
    totalTickets: 500,
    availableTickets: 350,
    description: 'Annual technology festival with latest innovations'
  },
  {
    id: 2,
    name: 'VelTech Lavaza',
    location: 'Convention Center',
    date: '2024-12-28',
    time: '14:00',
    price: 300,
    totalTickets: 400,
    availableTickets: 280,
    description: 'Cultural festival celebrating talent and creativity'
  },
  {
    id: 3,
    name: 'Flashmob Event',
    location: 'Downtown Plaza',
    date: '2024-12-30',
    time: '18:00',
    price: 200,
    totalTickets: 300,
    availableTickets: 150,
    description: 'Spontaneous performance and entertainment festival'
  }
]

function App() {
  const [userInfo, setUserInfo] = useState(null)
  const [events, setEvents] = useState(EVENTS_DATA)
  const [selectedEventId, setSelectedEventId] = useState(1)
  const [event, setEvent] = useState(events[0])
  const [availableTickets, setAvailableTickets] = useState(events[0].availableTickets)
  const [booking, setBooking] = useState(null)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [loading, setLoading] = useState(true)
  const [receiptData, setReceiptData] = useState(null)
  const [page, setPage] = useState('home')
  const [bookingHistory, setBookingHistory] = useState([])
  const [countdown, setCountdown] = useState('Loading...')
  const [toast, setToast] = useState({ visible: false, message: '' })

  // Initialize demo user on first load
  useEffect(() => {
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    if (users.length === 0) {
      const demoUser = {
        id: 1,
        name: 'Demo User',
        email: 'demo@example.com',
        password: 'demo123',
        phone: '9876543210'
      }
      localStorage.setItem('users', JSON.stringify([demoUser]))
    }
  }, [])

  // Load current user
  useEffect(() => {
    const stored = localStorage.getItem('currentUser')
    if (stored) {
      setUserInfo(JSON.parse(stored))
    }

    const storedHistory = JSON.parse(localStorage.getItem('bookings') || '[]')
    setBookingHistory(storedHistory)
    setLoading(false)
  }, [])

  useEffect(() => {
    const currentEvent = events.find(e => e.id === selectedEventId) || events[0]
    setEvent(currentEvent)
    setAvailableTickets(currentEvent.availableTickets)
  }, [selectedEventId])

  useEffect(() => {
    if (!event || page !== 'eventDetails') return

    const target = new Date(`${event.date} ${event.time}`)
    const interval = setInterval(() => {
      const now = new Date()
      const diff = target - now
      if (diff <= 0) {
        setCountdown('Event has started')
        clearInterval(interval)
        return
      }
      const days = Math.floor(diff / 1000 / 60 / 60 / 24)
      const hours = Math.floor(diff / 1000 / 60 / 60) % 24
      const minutes = Math.floor(diff / 1000 / 60) % 60
      const seconds = Math.floor(diff / 1000) % 60
      setCountdown(`${days}d ${hours}h ${minutes}m ${seconds}s`)
    }, 1000)

    return () => clearInterval(interval)
  }, [event, page])

  const toggleTheme = () => {
    // Theme already dark
  }

  const showToast = (message) => {
    setToast({ visible: true, message })
    setTimeout(() => setToast({ visible: false, message: '' }), 3000)
  }

  const handleUserInfo = (info) => {
    setUserInfo(info)
  }

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    setUserInfo(null)
    setPage('home')
  }

  const handleSelectEvent = (eventId) => {
    setSelectedEventId(eventId)
    setPage('eventDetails')
    setBooking(null)
  }

  const handleEventUpdate = (updatedEvent) => {
    const updatedEvents = events.map(e => e.id === updatedEvent.id ? updatedEvent : e)
    setEvents(updatedEvents)
    const currentEvent = updatedEvents.find(e => e.id === selectedEventId)
    setEvent(currentEvent)
  }

  const handleBooking = async (bookingData) => {
    try {
      const newAvailable = availableTickets - bookingData.numTickets
      setAvailableTickets(newAvailable)

      const ticketId = `TKT-${event.id}-${Math.floor(1000 + Math.random() * 9000)}`
      const bookingWithTicketId = {
        ...bookingData,
        ticketId,
        timestamp: new Date().toISOString()
      }
      
      setBooking(bookingWithTicketId)
      setShowConfirmation(true)

      const newHistory = [
        {
          ...bookingWithTicketId,
          eventName: event.name,
          eventId: event.id
        },
        ...bookingHistory
      ]
      localStorage.setItem('bookings', JSON.stringify(newHistory))
      setBookingHistory(newHistory)

      const updatedEvent = { ...event, availableTickets: newAvailable }
      handleEventUpdate(updatedEvent)

      showToast(`${bookingData.numTickets} tickets booked successfully for ${event.name}`)
    } catch (err) {
      console.error('Booking failed:', err)
      showToast('Booking failed. Please try again.')
    }
  }

  const handleConfirmationClose = () => {
    setShowConfirmation(false)
    setBooking(null)
    setPage('home')
  }

  const resetBooking = () => {
    setBooking(null)
    setShowConfirmation(false)
  }

  const handleReturnHome = () => {
    setPage('home')
    setReceiptData(null)
  }

  if (loading) return null

  // Show auth page if no user logged in
  if (!userInfo) {
    return <AuthPage onLogin={handleUserInfo} />
  }

  return (
    <>
      <Sidebar currentPage={page} setPage={setPage} userInfo={userInfo} onLogout={handleLogout} />

      {showConfirmation && booking && (
        <TicketConfirmation 
          booking={booking} 
          event={event} 
          userInfo={userInfo}
          onClose={handleConfirmationClose}
        />
      )}

      <div className="ml-64 bg-slate-950 min-h-screen p-8">
        {toast.visible && (
          <div className="fixed right-4 top-4 z-50 animate-toast rounded-3xl bg-cyan-600/95 px-6 py-4 text-sm font-semibold text-white shadow-2xl shadow-cyan-500/20">
            {toast.message}
          </div>
        )}

        {/* Home - Events Grid */}
        {page === 'home' && (
          <div>
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-white mb-2">Available Events</h1>
              <p className="text-slate-400">Choose an event and book your tickets</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {events.map(evt => (
                <EventCard key={evt.id} event={evt} onSelect={() => handleSelectEvent(evt.id)} />
              ))}
            </div>
          </div>
        )}

        {/* Event Details - Booking */}
        {page === 'eventDetails' && event && (
          <div>
            <button
              onClick={() => setPage('home')}
              className="mb-6 flex items-center gap-2 text-cyan-300 hover:text-cyan-200 transition"
            >
              ← Back to Events
            </button>

            <div className="mb-8">
              <h1 className="text-4xl font-bold text-white mb-2">{event.name}</h1>
              <p className="text-slate-400">{event.description}</p>
            </div>

            <div className="mb-8 grid gap-6 lg:grid-cols-[1.55fr_0.95fr]">
              <div className="rounded-[2rem] bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20 ring-1 ring-white/10 backdrop-blur-xl">
                <div className="flex flex-col gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Event Countdown</p>
                    <h2 className="mt-2 text-3xl font-semibold text-white">{countdown}</h2>
                  </div>
                  <div className="rounded-3xl bg-slate-950/80 px-5 py-4 text-slate-200 ring-1 ring-white/10">
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-400">📍 Location</p>
                    <p className="mt-2 text-lg font-semibold text-white">{event.location}</p>
                  </div>
                </div>
              </div>
              <div className="rounded-[2rem] bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20 ring-1 ring-white/10 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Quick Info</p>
                <div className="mt-5 grid gap-4">
                  <div className="rounded-3xl bg-slate-950/80 p-4 text-white ring-1 ring-white/10">
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Available Tickets</p>
                    <p className="mt-2 text-3xl font-semibold text-cyan-300">{availableTickets}</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950/80 p-4 text-white ring-1 ring-white/10">
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Price per Ticket</p>
                    <p className="mt-2 text-3xl font-semibold text-emerald-300">${event.price}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-8 xl:grid-cols-[1.15fr_0.95fr]">
              <div className="space-y-8">
                <EventDetails event={{ ...event, availableTickets }} countdown={countdown} />
              </div>
              <div className="space-y-8">
                <BookingForm onBook={handleBooking} availableTickets={availableTickets} />
              </div>
            </div>
          </div>
        )}

        {/* Dashboard */}
        {page === 'dashboard' && (
          <Dashboard bookingHistory={bookingHistory} event={event} availableTickets={availableTickets} />
        )}

        {/* Previous Bookings */}
        {page === 'history' && (
          <PreviousBookings bookingHistory={bookingHistory} event={event} />
        )}

        {/* Admin Portal */}
        {page === 'admin' && (
          <AdminPortal event={event} bookingHistory={bookingHistory} onEventUpdate={handleEventUpdate} />
        )}
      </div>
    </>
  )
}

export default App