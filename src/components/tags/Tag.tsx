// components/tags/Tag.tsx
import Link from 'next/link'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const tagVariants = cva(
  "inline-flex items-center justify-center px-6 py-3 text-sm font-normal rounded-full whitespace-nowrap transition-all duration-200 focus-visible:outline-none",
  {
    variants: {
      variant: {
        default: "bg-white text-dark hover:opacity-50 hover:bg-accent hover:text-white",
        active: "bg-accent text-white shadow-sm hover:opacity-50",
      },
      size: {
        default: "",
        sm: "px-4 py-2 text-xs",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

type TagProps = VariantProps<typeof tagVariants> & {
  name: string
  slug: string
  className?: string
}

export default function Tag({ 
  name, 
  slug, 
  variant, 
  size, 
  className 
}: TagProps) {
  
  const href = slug === 'all' ? '/' : `/${slug}`

  return (
    <Link
      href={href}
      className={cn(tagVariants({ variant, size }), className)}
    >
      {name}
    </Link>
  )
}