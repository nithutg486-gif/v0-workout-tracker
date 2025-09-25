import Navbar from "@/components/layout/navbar"
import Footer from "@/components/footer"
import Image from "next/image"

export default function YogaPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <div className="order-2 lg:order-1">
            <div className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/person-in-yoga-meditation-pose-with-plants-backgro.jpg"
                alt="Person in yoga meditation pose with plants background"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Content Section */}
          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                <span className="text-green-400">YOGA</span>
              </h1>
              <p className="text-gray-300 text-lg">
                Find inner peace and physical strength through ancient yoga practices and mindful movement.
              </p>
            </div>

            {/* Benefits Section */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-cyan-400">Benefits</h2>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Improves flexibility, balance, and core strength</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Reduces stress and promotes mental clarity</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Enhances breathing techniques and lung capacity</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Promotes better sleep and relaxation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">•</span>
                  <span>Builds mind-body connection and self-awareness</span>
                </li>
              </ul>
            </div>

            {/* Precautions Section */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-red-400">Precautions</h2>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Never force poses - listen to your body's limits</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Use props and modifications for challenging poses</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Avoid practicing on a full stomach</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Inform instructor of any injuries or health conditions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">⚠</span>
                  <span>Stay hydrated but avoid drinking during practice</span>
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
