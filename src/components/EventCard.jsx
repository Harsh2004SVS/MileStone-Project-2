const EventCard = ({ event, onSelect }) => {
  const eventIcons = {
    'Tech Fest 2024': '🚀',
    'VelTech Lavaza': '🎪',
    'Flashmob Event': '🎭'
  }

  const eventColors = {
    'Tech Fest 2024': 'from-cyan-600 to-blue-600',
    'VelTech Lavaza': 'from-purple-600 to-pink-600',
    'Flashmob Event': 'from-green-600 to-emerald-600'
  }

  return (
    <div 
      onClick={onSelect}
      className="group rounded-[2rem] bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900/80 p-6 ring-1 ring-white/10 hover:ring-cyan-400/50 transition cursor-pointer shadow-xl hover:shadow-2xl hover:shadow-cyan-500/20"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="text-5xl">{eventIcons[event.name] || '🎫'}</div>
        <span className="text-xs font-semibold text-cyan-300 bg-cyan-600/10 px-3 py-1 rounded-full ring-1 ring-cyan-400/30">
          {event.availableTickets} tickets
        </span>
      </div>

      <h3 className="text-2xl font-bold text-white mb-2">{event.name}</h3>
      <p className="text-slate-400 text-sm mb-4">{event.description}</p>

      <div className="space-y-2 mb-6">
        <div className="flex items-center gap-2 text-slate-300 text-sm">
          <span>📍</span>
          <span>{event.location}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-300 text-sm">
          <span>📅</span>
          <span>{event.date} at {event.time}</span>
        </div>
        <div className="flex items-center gap-2 text-emerald-300 text-sm font-semibold">
          <span>💰</span>
          <span>${event.price} per ticket</span>
        </div>
      </div>

      <div className="w-full bg-slate-950/80 rounded-full h-2 overflow-hidden ring-1 ring-white/10 mb-4">
        <div 
          className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full transition-all"
          style={{ width: `${((event.totalTickets - event.availableTickets) / event.totalTickets) * 100}%` }}
        ></div>
      </div>

      <button className="w-full rounded-lg bg-cyan-600/30 px-4 py-3 font-semibold text-cyan-300 ring-1 ring-cyan-400/30 hover:bg-cyan-600/40 transition group-hover:ring-cyan-400/50">
        Book Now →
      </button>
    </div>
  )
}

export default EventCard
