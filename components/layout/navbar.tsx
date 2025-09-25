"use client"

import Link from "next/link"
import { useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  const scrollToWorkouts = () => {
    if (pathname === "/") {
      // If on homepage, scroll to workouts section
      const workoutsSection = document.getElementById("workouts-section")
      if (workoutsSection) {
        workoutsSection.scrollIntoView({ behavior: "smooth" })
      }
    } else {
      // If on other pages, navigate to homepage and then scroll
      router.push("/#workouts-section")
    }
    setIsMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-md border-b border-gray-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl sm:text-3xl font-bold">
              <span className="text-white">Fit</span>
              <span className="text-cyan-400">Life</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={`transition-colors duration-200 text-lg font-medium ${
                pathname === "/" ? "text-cyan-400" : "text-white hover:text-cyan-400"
              }`}
            >
              HOME
            </Link>
            <button
              onClick={scrollToWorkouts}
              className="text-white hover:text-cyan-400 transition-colors duration-200 text-lg font-medium"
            >
              WORKOUTS
            </button>
            <Link
              href="/tracker"
              className={`transition-colors duration-200 text-lg font-medium ${
                pathname === "/tracker" ? "text-cyan-400" : "text-white hover:text-cyan-400"
              }`}
            >
              TRACKER
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white hover:text-cyan-400 transition-colors duration-200"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-800">
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                className={`transition-colors duration-200 text-lg font-medium ${
                  pathname === "/" ? "text-cyan-400" : "text-white hover:text-cyan-400"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                HOME
              </Link>
              <button
                onClick={scrollToWorkouts}
                className="text-white hover:text-cyan-400 transition-colors duration-200 text-lg font-medium text-left"
              >
                WORKOUTS
              </button>
              <Link
                href="/tracker"
                className={`transition-colors duration-200 text-lg font-medium ${
                  pathname === "/tracker" ? "text-cyan-400" : "text-white hover:text-cyan-400"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                TRACKER
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
