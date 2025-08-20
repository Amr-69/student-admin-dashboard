"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

interface LanguageContent {
  auth: {
    studentDashboard: {
      title: string
      signOut: string
      continueWatching: string
      noVideosWatched: string
      theoreticalContent: string
      practicalContent: string
    }
  }
  lectures: Array<{
    id: string
    title: string
    description: string
    category: string
    thumbnailImage?: string
    progress?: number
  }>
}

const englishContent: LanguageContent = {
  auth: {
    studentDashboard: {
      title: "Student Dashboard",
      signOut: "Sign Out",
      continueWatching: "Continue Watching",
      noVideosWatched: "No videos watched yet. Start learning!",
      theoreticalContent: "Theoretical Content",
      practicalContent: "Practical Content",
    },
  },
  lectures: [
    {
      id: "1",
      title: "Introduction to Programming",
      description: "Learn the basics of programming concepts and logic",
      category: "Theoretical",
      thumbnailImage: "/programming-tutorial.png",
      progress: 75,
    },
    {
      id: "2",
      title: "Variables and Data Types",
      description: "Understanding different data types and how to use variables",
      category: "Theoretical",
      thumbnailImage: "/coding-variables.png",
      progress: 50,
    },
    {
      id: "3",
      title: "Hands-on Coding Exercise",
      description: "Practice coding with real examples and exercises",
      category: "Practical",
      thumbnailImage: "/coding-practice.png",
      progress: 25,
    },
  ],
}

const arabicContent: LanguageContent = {
  auth: {
    studentDashboard: {
      title: "لوحة تحكم الطالب",
      signOut: "تسجيل الخروج",
      continueWatching: "متابعة المشاهدة",
      noVideosWatched: "لم تشاهد أي فيديوهات بعد. ابدأ التعلم!",
      theoreticalContent: "المحتوى النظري",
      practicalContent: "المحتوى العملي",
    },
  },
  lectures: englishContent.lectures, // Using same lecture data for now
}

interface LanguageContextType {
  language: string
  setLanguage: (lang: string) => void
  currentContent: LanguageContent
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState("en")

  const currentContent = language === "ar" ? arabicContent : englishContent

  return (
    <LanguageContext.Provider value={{ language, setLanguage, currentContent }}>{children}</LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
