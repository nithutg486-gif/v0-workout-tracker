"use client"

import { useState, useEffect } from "react"
import Navbar from "@/components/layout/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trash2, Plus, Calendar, Clock, Target, TrendingUp } from "lucide-react"

interface WorkoutEntry {
  id: string
  date: string
  exercise: string
  sets: number
  reps: number
  weight: number
  duration: number
  category: string
}

interface WorkoutStats {
  totalWorkouts: number
  totalDuration: number
  averageWorkoutsPerWeek: number
  favoriteExercise: string
}

export default function TrackerPage() {
  const [workouts, setWorkouts] = useState<WorkoutEntry[]>([])
  const [newWorkout, setNewWorkout] = useState({
    exercise: "",
    sets: 1,
    reps: 1,
    weight: 0,
    duration: 0,
    category: "Gym",
  })
  const [stats, setStats] = useState<WorkoutStats>({
    totalWorkouts: 0,
    totalDuration: 0,
    averageWorkoutsPerWeek: 0,
    favoriteExercise: "",
  })

  // Load workouts from localStorage on component mount
  useEffect(() => {
    const savedWorkouts = localStorage.getItem("fitlife-workouts")
    if (savedWorkouts) {
      const parsedWorkouts = JSON.parse(savedWorkouts)
      setWorkouts(parsedWorkouts)
      calculateStats(parsedWorkouts)
    }
  }, [])

  // Save workouts to localStorage whenever workouts change
  useEffect(() => {
    if (workouts.length > 0) {
      localStorage.setItem("fitlife-workouts", JSON.stringify(workouts))
      calculateStats(workouts)
    }
  }, [workouts])

  const calculateStats = (workoutList: WorkoutEntry[]) => {
    if (workoutList.length === 0) return

    const totalWorkouts = workoutList.length
    const totalDuration = workoutList.reduce((sum, workout) => sum + workout.duration, 0)

    // Calculate average workouts per week (assuming data spans multiple weeks)
    const dates = workoutList.map((w) => new Date(w.date))
    const oldestDate = new Date(Math.min(...dates.map((d) => d.getTime())))
    const newestDate = new Date(Math.max(...dates.map((d) => d.getTime())))
    const weeksDiff = Math.max(1, Math.ceil((newestDate.getTime() - oldestDate.getTime()) / (7 * 24 * 60 * 60 * 1000)))
    const averageWorkoutsPerWeek = Math.round((totalWorkouts / weeksDiff) * 10) / 10

    // Find most frequent exercise
    const exerciseCount = workoutList.reduce(
      (acc, workout) => {
        acc[workout.exercise] = (acc[workout.exercise] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )
    const favoriteExercise = Object.keys(exerciseCount).reduce(
      (a, b) => (exerciseCount[a] > exerciseCount[b] ? a : b),
      "",
    )

    setStats({
      totalWorkouts,
      totalDuration,
      averageWorkoutsPerWeek,
      favoriteExercise,
    })
  }

  const addWorkout = () => {
    if (!newWorkout.exercise.trim()) return

    const workout: WorkoutEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      ...newWorkout,
    }

    setWorkouts((prev) => [workout, ...prev])
    setNewWorkout({
      exercise: "",
      sets: 1,
      reps: 1,
      weight: 0,
      duration: 0,
      category: "Gym",
    })
  }

  const deleteWorkout = (id: string) => {
    setWorkouts((prev) => prev.filter((workout) => workout.id !== id))
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Gym":
        return "bg-blue-500"
      case "Cardio":
        return "bg-red-500"
      case "Yoga":
        return "bg-green-500"
      case "HIIT":
        return "bg-orange-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-white">WORKOUT</span>
            <span className="text-cyan-400 block">TRACKER</span>
          </h1>
          <p className="text-gray-300 text-lg">Track your fitness journey and monitor your progress over time.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Total Workouts</CardTitle>
              <Target className="h-4 w-4 text-cyan-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stats.totalWorkouts}</div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Total Duration</CardTitle>
              <Clock className="h-4 w-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stats.totalDuration} min</div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Weekly Average</CardTitle>
              <TrendingUp className="h-4 w-4 text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stats.averageWorkoutsPerWeek}</div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Favorite Exercise</CardTitle>
              <Calendar className="h-4 w-4 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold text-white truncate">{stats.favoriteExercise || "None yet"}</div>
            </CardContent>
          </Card>
        </div>

        {/* Add Workout Form */}
        <Card className="bg-gray-800 border-gray-700 mb-8">
          <CardHeader>
            <CardTitle className="text-xl text-white flex items-center gap-2">
              <Plus className="h-5 w-5 text-cyan-400" />
              Add New Workout
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Exercise Name and Category Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-300 mb-2">Exercise Name *</label>
                  <Input
                    placeholder="e.g., Push-ups, Bench Press, Squats"
                    value={newWorkout.exercise}
                    onChange={(e) => setNewWorkout((prev) => ({ ...prev, exercise: e.target.value }))}
                    className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                  <select
                    value={newWorkout.category}
                    onChange={(e) => setNewWorkout((prev) => ({ ...prev, category: e.target.value }))}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white"
                  >
                    <option value="Gym">Gym</option>
                    <option value="Cardio">Cardio</option>
                    <option value="Yoga">Yoga</option>
                    <option value="HIIT">HIIT</option>
                  </select>
                </div>
              </div>

              {/* Sets, Reps, and Weight Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Sets</label>
                  <Input
                    type="number"
                    placeholder="3"
                    min="1"
                    value={newWorkout.sets}
                    onChange={(e) => setNewWorkout((prev) => ({ ...prev, sets: Number.parseInt(e.target.value) || 1 }))}
                    className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Reps per Set</label>
                  <Input
                    type="number"
                    placeholder="12"
                    min="1"
                    value={newWorkout.reps}
                    onChange={(e) => setNewWorkout((prev) => ({ ...prev, reps: Number.parseInt(e.target.value) || 1 }))}
                    className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Weight (kg) <span className="text-gray-500 text-xs">- Optional</span>
                  </label>
                  <Input
                    type="number"
                    placeholder="50"
                    min="0"
                    step="0.5"
                    value={newWorkout.weight}
                    onChange={(e) =>
                      setNewWorkout((prev) => ({ ...prev, weight: Number.parseFloat(e.target.value) || 0 }))
                    }
                    className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  />
                </div>
              </div>

              {/* Duration Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Duration (minutes)</label>
                  <Input
                    type="number"
                    placeholder="30"
                    min="1"
                    value={newWorkout.duration}
                    onChange={(e) =>
                      setNewWorkout((prev) => ({ ...prev, duration: Number.parseInt(e.target.value) || 0 }))
                    }
                    className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <Button
                  onClick={addWorkout}
                  className="w-full md:w-auto bg-cyan-600 hover:bg-cyan-700 text-white px-8"
                  disabled={!newWorkout.exercise.trim()}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Workout
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Workout History */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-xl text-white">Workout History</CardTitle>
          </CardHeader>
          <CardContent>
            {workouts.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <Target className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No workouts recorded yet. Add your first workout above!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {workouts.map((workout) => (
                  <div key={workout.id} className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Badge className={`${getCategoryColor(workout.category)} text-white`}>{workout.category}</Badge>
                      <div>
                        <h3 className="font-semibold text-white">{workout.exercise}</h3>
                        <p className="text-sm text-gray-400">
                          {workout.sets} sets × {workout.reps} reps
                          {workout.weight > 0 && ` @ ${workout.weight}kg`}
                          {workout.duration > 0 && ` • ${workout.duration} min`}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-400">{workout.date}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteWorkout(workout.id)}
                        className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  )
}
