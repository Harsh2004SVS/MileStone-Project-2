const Sidebar = ({ currentPage, setPage, userInfo, onLogout }) => {
  const menuItems = [
    { id: 'home', label: 'Book Tickets', icon: '🏠' },
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'history', label: 'Previous Bookings', icon: '📜' },
    { id: 'admin', label: 'Admin Portal', icon: '🔐' }
  ]

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900/80 ring-1 ring-white/10 backdrop-blur-xl flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <h1 className="text-2xl font-bold text-white mb-2">🎫 Ticket Hub</h1>
        <p className="text-xs text-slate-400">Event Booking System</p>
      </div>

      {/* User Info */}
      {userInfo && (
        <div className="p-4 mx-4 mt-4 rounded-lg bg-slate-950/50 ring-1 ring-white/10">
          <p className="text-xs text-slate-400">Logged in as</p>
          <p className="text-sm font-semibold text-white truncate">{userInfo.name}</p>
          <p className="text-xs text-cyan-300 truncate">{userInfo.email}</p>
        </div>
      )}

      {/* Menu */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map(item => (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            className={`w-full text-left px-4 py-3 rounded-lg font-semibold text-sm transition ${
              currentPage === item.id
                ? 'bg-cyan-600/30 text-cyan-300 ring-1 ring-cyan-400/50'
                : 'text-slate-300 hover:bg-slate-900/50 hover:text-white'
            }`}
          >
            <span className="mr-3">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-white/10">
        <button
          onClick={onLogout}
          className="w-full px-4 py-2 rounded-lg bg-red-600/20 text-red-300 ring-1 ring-red-400/30 hover:bg-red-600/30 transition font-semibold text-sm"
        >
          🚪 Logout
        </button>
      </div>
    </div>
  )
}

export default Sidebar
