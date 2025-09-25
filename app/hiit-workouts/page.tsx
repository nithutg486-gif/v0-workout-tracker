import Navbar from "@/components/layout/navbar"
import Footer from "@/components/footer"
import Image from "next/image"

export default function HIITWorkoutsPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <div className="order-2 lg:order-1">
            <div className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/athletic-person-jumping-or-running-in-workout-clot.jpg"
                alt="Athletic person jumping or running in workout clothes"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Content Section */}
          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                <span className="text-white">HIIT</span>
                <span className="text-green-400 block">WORKOUTS</span>
              </h1>
              <p className="text-gray-300 text-lg">
                Maximize your fitness results with high-intensity interval training for efficient fat burning.
              </p>
            </div>

            {/* Benefits Section */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-cyan-400">Benefits</h2>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Burns more calories in less time than traditional cardio</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Continues burning calories hours after workout (EPOC effect)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Improves cardiovascular health and endurance</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Time-efficient workouts perfect for busy schedules</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Builds both strength and cardiovascular fitness</span>
                </li>
              </ul>
            </div>

            {/* Precautions Section */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-red-400">Precautions</h2>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Build up intensity gradually - don't start at maximum effort</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Allow adequate recovery time between HIIT sessions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Stop if you feel dizzy, nauseous, or experience chest pain</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Maintain proper form even when fatigued</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Not recommended for beginners - build base fitness first</span>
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
