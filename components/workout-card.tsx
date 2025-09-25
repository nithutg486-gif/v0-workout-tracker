import Image from "next/image"
import Link from "next/link"

interface WorkoutCardProps {
  title: string
  imageSrc: string
  imageAlt: string
  href: string
}

export function WorkoutCard({ title, imageSrc, imageAlt, href }: WorkoutCardProps) {
  return (
    <Link href={href} className="group cursor-pointer">
      <div className="relative bg-gray-800 rounded-lg overflow-hidden border-2 border-dashed border-gray-600 hover:border-green-400 transition-colors p-3 sm:p-4">
        <div className="aspect-square relative mb-3 sm:mb-4">
          <Image src={imageSrc || "/placeholder.svg"} alt={imageAlt} fill className="object-cover rounded-lg" />
        </div>
        <h3 className="text-green-400 font-bold text-sm sm:text-base lg:text-lg text-center tracking-wide">{title}</h3>
      </div>
    </Link>
  )
}
