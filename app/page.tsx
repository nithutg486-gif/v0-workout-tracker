"use client"

import { useEffect } from "react"
import Image from "next/image"
import { WorkoutCard } from "@/components/workout-card"
import Footer from "@/components/footer"
import Navbar from "@/components/layout/navbar"

const workoutCategories = [
  {
    title: "GYM WORKOUTS",
    imageSrc: "/kettlebells-and-gym-equipment-on-floor.jpg",
    imageAlt: "Gym equipment including kettlebells",
    href: "/gym-workouts",
  },
  {
    title: "INDOOR EXERCISES",
    imageSrc: "/person-doing-indoor-exercises-at-home-with-equipme.jpg",
    imageAlt: "Person exercising indoors",
    href: "/indoor-exercises",
  },
  {
    title: "YOGA",
    imageSrc: "/person-in-yoga-meditation-pose-with-plants-backgro.jpg",
    imageAlt: "Person in yoga meditation pose",
    href: "/yoga",
  },
  {
    title: "HIIT WORKOUTS",
    imageSrc: "/athletic-person-jumping-or-running-in-workout-clot.jpg",
    imageAlt: "Person doing HIIT workout",
    href: "/hiit-workouts",
  },
]

export default function HomePage() {
  useEffect(() => {
    if (window.location.hash === "#workouts-section") {
      setTimeout(() => {
        const workoutsSection = document.getElementById("workouts-section")
        if (workoutsSection) {
          workoutsSection.scrollIntoView({ behavior: "smooth" })
        }
      }, 100)
    }
  }, [])

  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[50vh] sm:h-[60vh] lg:h-[70vh] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="/images/design-mode/vecteezy_ai-generated-exercise-machines-in-a-gym_37234572.jpg"
            alt="Modern gym with equipment"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white mb-2 sm:mb-4 tracking-tight">
            CONSISTENCY
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-cyan-400 font-semibold tracking-wide px-2">
            IS THE KEY TO UNLOCK YOUR POTENTIAL
          </p>
        </div>
      </section>

      {/* Workout Categories */}
      <section id="workouts-section" className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {workoutCategories.map((category, index) => (
              <WorkoutCard
                key={index}
                title={category.title}
                imageSrc={category.imageSrc}
                imageAlt={category.imageAlt}
                href={category.href}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
