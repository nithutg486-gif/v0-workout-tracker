export default function Footer() {
  return (
    <footer className="bg-gray-800 border-t border-gray-700 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mb-4">
            <div className="text-white font-bold text-xl">
              Fit<span className="text-cyan-400">Life</span>
            </div>
          </div>
          <p className="text-gray-400 text-sm">&copy; {new Date().getFullYear()} FitLife. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
