"use client"

import { useState, useEffect } from "react"
import Navbar from "@/components/layout/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trash2, Plus, Calendar, Clock, Target, TrendingUp, User, Lightbulb } from "lucide-react"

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

interface UserProfile {
  weight: number
  height: number
  bmi: number
  healthIssues: string
  fitnessGoal: string
}

interface WorkoutRecommendation {
  category: string
  duration: number
  frequency: string
  exercises: string[]
  notes: string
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

  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [showProfileForm, setShowProfileForm] = useState(false)
  const [profileForm, setProfileForm] = useState({
    weight: "",
    height: "",
    healthIssues: "",
    fitnessGoal: "",
  })
  const [recommendations, setRecommendations] = useState<WorkoutRecommendation[]>([])

  // Load workouts from localStorage on component mount
  useEffect(() => {
    const savedWorkouts = localStorage.getItem("fitlife-workouts")
    if (savedWorkouts) {
      const parsedWorkouts = JSON.parse(savedWorkouts)
      setWorkouts(parsedWorkouts)
      calculateStats(parsedWorkouts)
    }

    const savedProfile = localStorage.getItem("fitlife-user-profile")
    if (savedProfile) {
      const parsedProfile = JSON.parse(savedProfile)
      setUserProfile(parsedProfile)
      generateRecommendations(parsedProfile)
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

  const calculateBMI = (weight: number, height: number): number => {
    const heightInMeters = height / 100
    return Number.parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(1))
  }

  const saveUserProfile = () => {
    const weight = Number.parseFloat(profileForm.weight)
    const height = Number.parseFloat(profileForm.height)

    if (!weight || !height || weight <= 0 || height <= 0) {
      alert("Please enter valid weight and height values")
      return
    }

    const bmi = calculateBMI(weight, height)

    const profile: UserProfile = {
      weight,
      height,
      bmi,
      healthIssues: profileForm.healthIssues,
      fitnessGoal: profileForm.fitnessGoal,
    }

    setUserProfile(profile)
    localStorage.setItem("fitlife-user-profile", JSON.stringify(profile))
    generateRecommendations(profile)
    setShowProfileForm(false)
  }

  const generateRecommendations = (profile: UserProfile) => {
    const recs: WorkoutRecommendation[] = []
    const goal = profile.fitnessGoal.toLowerCase()
    const bmi = profile.bmi
    const hasHealthIssues = profile.healthIssues.trim().length > 0

    // Determine intensity based on BMI and health issues
    const isOverweight = bmi > 25
    const isUnderweight = bmi < 18.5
    const needsLowImpact = hasHealthIssues || isOverweight

    // Weight Loss Goal
    if (goal.includes("weight loss") || goal.includes("lose weight") || goal.includes("fat loss")) {
      recs.push({
        category: "Cardio",
        duration: needsLowImpact ? 30 : 45,
        frequency: "5-6 times per week",
        exercises: needsLowImpact
          ? ["Brisk Walking", "Swimming", "Cycling", "Elliptical"]
          : ["Running", "Jump Rope", "Burpees", "Mountain Climbers"],
        notes: needsLowImpact
          ? "Start with low-impact cardio to protect joints. Gradually increase intensity."
          : "High-intensity cardio combined with strength training for optimal fat loss.",
      })

      recs.push({
        category: "HIIT",
        duration: 20,
        frequency: "3 times per week",
        exercises: ["Jumping Jacks", "High Knees", "Squat Jumps", "Plank"],
        notes: "Short, intense workouts to boost metabolism. Rest 1-2 days between sessions.",
      })
    }

    // Muscle Gain Goal
    if (goal.includes("muscle") || goal.includes("gain") || goal.includes("bulk") || goal.includes("strength")) {
      recs.push({
        category: "Gym",
        duration: 60,
        frequency: "4-5 times per week",
        exercises: ["Bench Press", "Squats", "Deadlifts", "Pull-ups", "Shoulder Press"],
        notes: "Focus on progressive overload. Increase weight gradually. Ensure proper form.",
      })

      if (isUnderweight) {
        recs.push({
          category: "Gym",
          duration: 45,
          frequency: "Daily",
          exercises: ["Compound Movements", "Dumbbell Exercises", "Resistance Training"],
          notes: "Combine with high-calorie diet. Focus on compound movements for mass gain.",
        })
      }
    }

    // Flexibility/Wellness Goal
    if (
      goal.includes("flexibility") ||
      goal.includes("wellness") ||
      goal.includes("stress") ||
      goal.includes("yoga") ||
      goal.includes("mobility")
    ) {
      recs.push({
        category: "Yoga",
        duration: 30,
        frequency: "Daily or 5-6 times per week",
        exercises: ["Sun Salutations", "Warrior Poses", "Downward Dog", "Child's Pose", "Meditation"],
        notes: "Improves flexibility, reduces stress, and enhances mind-body connection.",
      })
    }

    // General Fitness Goal
    if (
      goal.includes("fitness") ||
      goal.includes("health") ||
      goal.includes("general") ||
      goal.includes("maintain") ||
      recs.length === 0
    ) {
      recs.push({
        category: "Gym",
        duration: 45,
        frequency: "3-4 times per week",
        exercises: ["Squats", "Push-ups", "Lunges", "Planks", "Rows"],
        notes: "Balanced routine for overall fitness. Mix strength and cardio.",
      })

      recs.push({
        category: "Cardio",
        duration: 30,
        frequency: "3 times per week",
        exercises: ["Jogging", "Cycling", "Swimming", "Dancing"],
        notes: "Maintain cardiovascular health and endurance.",
      })
    }

    // Add health-specific recommendations
    if (hasHealthIssues) {
      const healthLower = profile.healthIssues.toLowerCase()

      if (healthLower.includes("joint") || healthLower.includes("arthritis") || healthLower.includes("knee")) {
        recs.push({
          category: "Yoga",
          duration: 25,
          frequency: "4-5 times per week",
          exercises: ["Gentle Stretching", "Chair Yoga", "Water Aerobics", "Tai Chi"],
          notes: "Low-impact exercises to improve mobility without stressing joints.",
        })
      }

      if (healthLower.includes("back") || healthLower.includes("spine")) {
        recs.push({
          category: "Yoga",
          duration: 20,
          frequency: "Daily",
          exercises: ["Cat-Cow Stretch", "Bird Dog", "Pelvic Tilts", "Core Strengthening"],
          notes: "Focus on core strength and flexibility to support spine health.",
        })
      }

      if (healthLower.includes("heart") || healthLower.includes("cardiac") || healthLower.includes("blood pressure")) {
        recs.push({
          category: "Cardio",
          duration: 20,
          frequency: "5 times per week",
          exercises: ["Walking", "Light Cycling", "Swimming", "Gentle Aerobics"],
          notes: "Moderate-intensity cardio. Consult your doctor before starting. Monitor heart rate.",
        })
      }
    }

    setRecommendations(recs)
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

  const getBMICategory = (bmi: number): string => {
    if (bmi < 18.5) return "Underweight"
    if (bmi < 25) return "Normal"
    if (bmi < 30) return "Overweight"
    return "Obese"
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

        <Card className="bg-gray-800 border-gray-700 mb-8">
          <CardHeader>
            <CardTitle className="text-xl text-white flex items-center justify-between">
              <span className="flex items-center gap-2">
                <User className="h-5 w-5 text-cyan-400" />
                Your Profile
              </span>
              <Button
                onClick={() => setShowProfileForm(!showProfileForm)}
                variant="outline"
                size="sm"
                className="border-cyan-600 text-cyan-400 hover:bg-cyan-600 hover:text-white"
              >
                {userProfile ? "Edit Profile" : "Set Up Profile"}
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!userProfile && !showProfileForm && (
              <div className="text-center py-6 text-gray-400">
                <User className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="mb-2">Set up your profile to get personalized workout recommendations!</p>
                <p className="text-sm">Enter your physical details and fitness goals.</p>
              </div>
            )}

            {userProfile && !showProfileForm && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="bg-gray-700 p-4 rounded-lg">
                  <p className="text-sm text-gray-400 mb-1">Weight</p>
                  <p className="text-xl font-bold text-white">{userProfile.weight} kg</p>
                </div>
                <div className="bg-gray-700 p-4 rounded-lg">
                  <p className="text-sm text-gray-400 mb-1">Height</p>
                  <p className="text-xl font-bold text-white">{userProfile.height} cm</p>
                </div>
                <div className="bg-gray-700 p-4 rounded-lg">
                  <p className="text-sm text-gray-400 mb-1">BMI</p>
                  <p className="text-xl font-bold text-white">{userProfile.bmi}</p>
                  <p className="text-xs text-gray-400 mt-1">{getBMICategory(userProfile.bmi)}</p>
                </div>
                <div className="bg-gray-700 p-4 rounded-lg">
                  <p className="text-sm text-gray-400 mb-1">Health Issues</p>
                  <p className="text-sm text-white">{userProfile.healthIssues || "None"}</p>
                </div>
                <div className="bg-gray-700 p-4 rounded-lg">
                  <p className="text-sm text-gray-400 mb-1">Fitness Goal</p>
                  <p className="text-sm text-white">{userProfile.fitnessGoal || "Not set"}</p>
                </div>
              </div>
            )}

            {showProfileForm && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Weight (kg) *</label>
                    <Input
                      type="number"
                      placeholder="70"
                      min="1"
                      step="0.1"
                      value={profileForm.weight}
                      onChange={(e) => setProfileForm((prev) => ({ ...prev, weight: e.target.value }))}
                      className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Height (cm) *</label>
                    <Input
                      type="number"
                      placeholder="175"
                      min="1"
                      value={profileForm.height}
                      onChange={(e) => setProfileForm((prev) => ({ ...prev, height: e.target.value }))}
                      className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Health Issues <span className="text-gray-500 text-xs">- Optional</span>
                  </label>
                  <Input
                    placeholder="e.g., Joint pain, back issues, heart condition"
                    value={profileForm.healthIssues}
                    onChange={(e) => setProfileForm((prev) => ({ ...prev, healthIssues: e.target.value }))}
                    className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Fitness Goal *</label>
                  <Input
                    placeholder="e.g., Weight loss, muscle gain, flexibility, general fitness"
                    value={profileForm.fitnessGoal}
                    onChange={(e) => setProfileForm((prev) => ({ ...prev, fitnessGoal: e.target.value }))}
                    className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <Button
                    onClick={saveUserProfile}
                    className="bg-cyan-600 hover:bg-cyan-700 text-white"
                    disabled={!profileForm.weight || !profileForm.height || !profileForm.fitnessGoal}
                  >
                    Save Profile
                  </Button>
                  <Button
                    onClick={() => setShowProfileForm(false)}
                    variant="outline"
                    className="border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {recommendations.length > 0 && (
          <Card className="bg-gradient-to-br from-cyan-900/30 to-gray-800 border-cyan-700 mb-8">
            <CardHeader>
              <CardTitle className="text-xl text-white flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-yellow-400" />
                Your Personalized Workout Plan
              </CardTitle>
              <p className="text-sm text-gray-300 mt-2">
                Based on your profile, here are recommended workouts to help you achieve your fitness goals.
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recommendations.map((rec, index) => (
                  <div key={index} className="bg-gray-800 p-5 rounded-lg border border-gray-700">
                    <div className="flex items-center justify-between mb-3">
                      <Badge className={`${getCategoryColor(rec.category)} text-white`}>{rec.category}</Badge>
                      <span className="text-sm text-gray-400">{rec.frequency}</span>
                    </div>
                    <div className="mb-3">
                      <p className="text-lg font-semibold text-white mb-1">{rec.duration} minutes per session</p>
                      <p className="text-sm text-gray-300">{rec.notes}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-400 mb-2">Recommended Exercises:</p>
                      <div className="flex flex-wrap gap-2">
                        {rec.exercises.map((exercise, idx) => (
                          <span key={idx} className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">
                            {exercise}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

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
