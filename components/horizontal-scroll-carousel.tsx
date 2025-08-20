"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface HorizontalScrollCarouselProps {
  title: string
  children: ReactNode
  isArabic?: boolean
}

export default function HorizontalScrollCarousel({ title, children, isArabic = false }: HorizontalScrollCarouselProps) {
  return (
    <div className="w-full">
      <h2 className={cn("text-2xl font-bold mb-6 text-gray-900", isArabic && "text-right")}>{title}</h2>
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-6 w-max">{children}</div>
      </div>
    </div>
  )
}
