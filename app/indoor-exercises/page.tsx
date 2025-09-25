import Navbar from "@/components/layout/navbar"
import Footer from "@/components/footer"
import Image from "next/image"

export default function IndoorExercisesPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <div className="order-2 lg:order-1">
            <div className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/person-doing-indoor-exercises-at-home-with-equipme.jpg"
                alt="Person doing indoor exercises at home"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Content Section */}
          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                <span className="text-white">INDOOR</span>
                <span className="text-green-400 block">EXERCISES</span>
              </h1>
              <p className="text-gray-300 text-lg">
                Stay fit from the comfort of your home with effective bodyweight and equipment exercises.
              </p>
            </div>

            {/* Benefits Section */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-cyan-400">Benefits</h2>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Convenience of working out anytime without travel</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Cost-effective with minimal equipment requirements</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Privacy and comfort of your own space</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Flexible scheduling that fits your lifestyle</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Weather-independent fitness routine</span>
                </li>
              </ul>
            </div>

            {/* Precautions Section */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-red-400">Precautions</h2>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Ensure adequate space to move safely without obstacles</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Use proper flooring or mats to prevent slipping</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Maintain good ventilation for comfortable breathing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Start slowly and progress gradually to avoid overexertion</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Stay motivated with music or workout videos</span>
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
