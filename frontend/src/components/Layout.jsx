import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookOpen, LogOut, User } from 'lucide-react'
import { useAuth } from '../App'

export default function Layout({ children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleLogout() {
    logout()
    navigate('/login')
  }

  const initials = user?.name
    ? user.name.slice(0, 2).toUpperCase()
    : 'ZG'

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <header className="sticky top-0 z-30 h-14 bg-white border-b border-gray-200 flex items-center px-6">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 font-bold text-lg text-gray-900 hover:text-[#378ADD] transition-colors"
        >
          <BookOpen size={22} className="text-[#378ADD]" />
          Zage
        </button>

        <div className="ml-auto relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen((o) => !o)}
            className="w-9 h-9 rounded-full bg-[#378ADD] text-white text-sm font-semibold flex items-center justify-center hover:bg-[#2d6fc0] transition-colors"
          >
            {initials}
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 top-11 w-52 bg-white border border-gray-200 rounded-lg shadow-sm py-1 text-sm">
              <div className="px-4 py-2 border-b border-gray-100 text-gray-500 truncate">
                {user?.email}
              </div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <LogOut size={15} />
                ออกจากระบบ
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Page content */}
      <main className="flex-1">{children}</main>
    </div>
  )
}
