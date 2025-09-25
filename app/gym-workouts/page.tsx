import Navbar from "@/components/layout/navbar"
import Footer from "@/components/footer"
import Image from "next/image"

export default function GymWorkoutsPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <div className="order-2 lg:order-1">
            <div className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/kettlebells-and-gym-equipment-on-floor.jpg"
                alt="Gym equipment including kettlebells and weights"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Content Section */}
          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                <span className="text-white">GYM</span>
                <span className="text-green-400 block">WORKOUTS</span>
              </h1>
              <p className="text-gray-300 text-lg">
                Transform your body with professional gym equipment and structured workout routines.
              </p>
            </div>

            {/* Benefits Section */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-cyan-400">Benefits</h2>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Build significant muscle mass and strength with heavy weights</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Access to professional-grade equipment for targeted muscle groups</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Structured progressive overload for continuous improvement</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Social environment that motivates and challenges you</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Professional guidance and spotting available when needed</span>
                </li>
              </ul>
            </div>

            {/* Precautions Section */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-red-400">Precautions</h2>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Always warm up properly before lifting heavy weights</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Use proper form to prevent injuries - start with lighter weights</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Don't skip rest days - muscles grow during recovery</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Stay hydrated and maintain proper nutrition</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Ask for help or spotting when attempting heavy lifts</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
