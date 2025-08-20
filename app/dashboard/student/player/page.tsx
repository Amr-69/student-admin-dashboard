"use client"

import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function VideoPlayerPage() {
  const searchParams = useSearchParams()
  const videoId = searchParams.get("id")

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/dashboard/student">
          <Button variant="outline">← Back to Dashboard</Button>
        </Link>
      </div>

      <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center mb-6">
        <div className="text-white text-center">
          <h2 className="text-2xl font-bold mb-2">Video Player</h2>
          <p>Playing video ID: {videoId}</p>
          <p className="text-sm text-gray-300 mt-2">
            This is a placeholder. In a real app, you would integrate with a video player.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg p-6 shadow-lg">
        <h1 className="text-3xl font-bold mb-4">Video Title</h1>
        <p className="text-gray-600 mb-4">This is where the video description and additional content would appear.</p>
        <div className="flex gap-4">
          <Button>Mark as Complete</Button>
          <Button variant="outline">Add to Favorites</Button>
        </div>
      </div>
    </div>
  )
}
