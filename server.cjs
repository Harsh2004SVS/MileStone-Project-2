const express = require('express')
const cors = require('cors')
const app = express()

app.use(cors())
app.use(express.json())

let availableTickets = 100
let bookings = []

app.get('/api/event', (req, res) => {
  res.json({
    name: "Tech Fest 2024",
    department: "Computer Science",
    date: "2024-05-15",
    time: "10:00 AM",
    venue: "Auditorium",
    price: 50,
    availableTickets
  })
})

app.post('/api/book', (req, res) => {
  const { name, email, department, numTickets } = req.body
  if (!name || !email || !department || !numTickets) {
    return res.status(400).json({ error: 'All fields required' })
  }
  if (numTickets > availableTickets) {
    return res.status(400).json({ error: 'Not enough tickets' })
  }
  availableTickets -= numTickets
  const booking = { name, email, department, numTickets, total: numTickets * 50 }
  bookings.push(booking)
  res.json({ message: 'Booking successful', booking })
})

app.listen(3000, () => console.log('Server running on port 3000'))