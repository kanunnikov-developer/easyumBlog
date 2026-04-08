// app/[tag]/[slug]/ViewCounter.tsx
'use client'

import { useEffect, useState, useTransition } from 'react'
import { Eye } from 'lucide-react'
import { incrementPostViews } from '@/lib/action'

type ViewCounterProps = {
  slug: string
  initialViews: number
}

export default function ViewCounter({ slug, initialViews }: ViewCounterProps) {
  const [views, setViews] = useState(initialViews)
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    startTransition(async () => {
      const newViews = await incrementPostViews(slug)
      setViews(newViews)
    })
  }, [slug])

  return (
    <div className="flex items-center gap-2">
      <Eye className="w-5 h-5" />
      <span>{views} просмотров</span>
    </div>
  )
}