import { useState } from 'react'

const AuthPage = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: ''
  })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email)
  }

  const validatePhone = (phone) => {
    return /^\d{10}$/.test(phone.replace(/\D/g, ''))
  }

  const validatePassword = (password) => {
    return password.length >= 6
  }

  const validateLogin = () => {
    const newErrors = {}
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!validateEmail(formData.email)) newErrors.email = 'Invalid email'
    if (!formData.password.trim()) newErrors.password = 'Password is required'
    else if (!validatePassword(formData.password)) newErrors.password = 'Password must be at least 6 characters'
    return newErrors
  }

  const validateRegister = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!validateEmail(formData.email)) newErrors.email = 'Invalid email'
    if (!formData.password.trim()) newErrors.password = 'Password is required'
    else if (!validatePassword(formData.password)) newErrors.password = 'Password must be at least 6 characters'
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required'
    else if (!validatePhone(formData.phone)) newErrors.phone = 'Phone must be 10 digits'
    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name === 'phone') {
      setFormData({ ...formData, [name]: value.replace(/\D/g, '').slice(0, 10) })
    } else {
      setFormData({ ...formData, [name]: value })
    }
  }

  const handleLogin = (e) => {
    e.preventDefault()
    const newErrors = validateLogin()
    
    if (Object.keys(newErrors).length === 0) {
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      const user = users.find(u => u.email === formData.email && u.password === formData.password)
      
      if (user) {
        const userData = {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone
        }
        localStorage.setItem('currentUser', JSON.stringify(userData))
        onLogin(userData)
      } else {
        setMessage('❌ Invalid email or password')
        setTimeout(() => setMessage(''), 3000)
      }
    } else {
      setErrors(newErrors)
    }
  }

  const handleRegister = (e) => {
    e.preventDefault()
    const newErrors = validateRegister()
    
    if (Object.keys(newErrors).length === 0) {
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      const userExists = users.find(u => u.email === formData.email)
      
      if (userExists) {
        setMessage('❌ Email already registered')
        setTimeout(() => setMessage(''), 3000)
      } else {
        const newUser = {
          id: Date.now(),
          name: formData.name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone
        }
        users.push(newUser)
        localStorage.setItem('users', JSON.stringify(users))
        
        setMessage('✅ Registration successful! Logging in...')
        setTimeout(() => {
          const userData = {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            phone: newUser.phone
          }
          localStorage.setItem('currentUser', JSON.stringify(userData))
          onLogin(userData)
        }, 1500)
      }
    } else {
      setErrors(newErrors)
    }
  }

  const handleToggle = () => {
    setIsLogin(!isLogin)
    setFormData({ name: '', email: '', password: '', phone: '' })
    setErrors({})
    setMessage('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-900/80 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo & Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">🎫 Ticket Hub</h1>
          <p className="text-slate-400">Event Booking System</p>
        </div>

        {/* Auth Card */}
        <div className="rounded-[2rem] bg-gradient-to-b from-slate-900 to-slate-950 p-8 shadow-2xl ring-1 ring-white/10 backdrop-blur-xl">
          {/* Tabs */}
          <div className="flex gap-3 mb-8">
            <button
              onClick={() => handleToggle()}
              className={`flex-1 py-3 rounded-lg font-semibold text-sm transition ${
                isLogin
                  ? 'bg-cyan-600/30 text-cyan-300 ring-1 ring-cyan-400/50'
                  : 'bg-slate-950/50 text-slate-300 hover:text-white'
              }`}
            >
              🔓 Login
            </button>
            <button
              onClick={() => handleToggle()}
              className={`flex-1 py-3 rounded-lg font-semibold text-sm transition ${
                !isLogin
                  ? 'bg-cyan-600/30 text-cyan-300 ring-1 ring-cyan-400/50'
                  : 'bg-slate-950/50 text-slate-300 hover:text-white'
              }`}
            >
              ✍️ Register
            </button>
          </div>

          {/* Message */}
          {message && (
            <div className={`mb-6 p-3 rounded-lg text-sm font-semibold text-center ${
              message.includes('✅')
                ? 'bg-emerald-600/20 text-emerald-300 ring-1 ring-emerald-400/30'
                : 'bg-red-600/20 text-red-300 ring-1 ring-red-400/30'
            }`}>
              {message}
            </div>
          )}

          {/* Login Form */}
          {isLogin ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  📧 Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3 text-white placeholder-slate-500 transition focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  🔐 Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3 text-white placeholder-slate-500 transition focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
                {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-cyan-600/30 px-4 py-3 font-semibold text-cyan-300 ring-1 ring-cyan-400/30 hover:bg-cyan-600/40 transition mt-6"
              >
                Login →
              </button>

              <p className="text-center text-sm text-slate-400 mt-4">
                Don't have an account?{' '}
                <button
                  onClick={handleToggle}
                  className="text-cyan-300 hover:text-cyan-200 font-semibold transition"
                  type="button"
                >
                  Register here
                </button>
              </p>
            </form>
          ) : (
            /* Register Form */
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  👤 Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3 text-white placeholder-slate-500 transition focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  📧 Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3 text-white placeholder-slate-500 transition focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  📱 Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="9876543210"
                  className="w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3 text-white placeholder-slate-500 transition focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
                {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  🔐 Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="At least 6 characters"
                  className="w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3 text-white placeholder-slate-500 transition focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
                {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-emerald-600/30 px-4 py-3 font-semibold text-emerald-300 ring-1 ring-emerald-400/30 hover:bg-emerald-600/40 transition mt-6"
              >
                Create Account →
              </button>

              <p className="text-center text-sm text-slate-400 mt-4">
                Already have an account?{' '}
                <button
                  onClick={handleToggle}
                  className="text-cyan-300 hover:text-cyan-200 font-semibold transition"
                  type="button"
                >
                  Login here
                </button>
              </p>
            </form>
          )}

          {/* Demo Info */}
          <div className="mt-8 p-4 rounded-lg bg-slate-950/50 ring-1 ring-white/10 text-xs text-slate-400">
            <p className="font-semibold text-slate-300 mb-2">💡 Demo Credentials:</p>
            <p>Email: <span className="text-cyan-300">demo@example.com</span></p>
            <p>Password: <span className="text-cyan-300">demo123</span></p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-slate-500 text-xs mt-6">
          © 2024 Ticket Hub. All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default AuthPage
