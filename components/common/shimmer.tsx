import type React from "react"
import { cn } from "@/lib/utils"

// Base shimmer effect
export function Shimmer({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse bg-gradient-to-r from-[#1A1A1A] via-[#2A2A2A] to-[#1A1A1A] bg-[length:200%_100%] animate-shimmer",
        className,
      )}
      {...props}
    />
  )
}

// Card shimmer
export function ShimmerCard({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("bg-[#111111] border border-[#323232]/50 rounded-lg p-6 space-y-4", className)} {...props}>
      {children}
    </div>
  )
}

// Text shimmer lines
export function ShimmerText({
  lines = 1,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { lines?: number }) {
  return (
    <div className={cn("space-y-2", className)} {...props}>
      {Array.from({ length: lines }).map((_, i) => (
        <Shimmer key={i} className={cn("h-4 rounded", i === lines - 1 && lines > 1 ? "w-3/4" : "w-full")} />
      ))}
    </div>
  )
}

// Avatar shimmer
export function ShimmerAvatar({
  size = "md",
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { size?: "sm" | "md" | "lg" }) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  }

  return <Shimmer className={cn("rounded-full", sizeClasses[size], className)} {...props} />
}

// Table shimmer
export function ShimmerTable({
  rows = 5,
  cols = 4,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { rows?: number; cols?: number }) {
  return (
    <div className={cn("space-y-3", className)} {...props}>
      {/* Table header */}
      <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {Array.from({ length: cols }).map((_, i) => (
          <Shimmer key={i} className="h-4 rounded" />
        ))}
      </div>

      {/* Table rows */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="grid gap-4" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
          {Array.from({ length: cols }).map((_, colIndex) => (
            <Shimmer key={colIndex} className="h-4 rounded" />
          ))}
        </div>
      ))}
    </div>
  )
}

// Chart shimmer
export function ShimmerChart({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("space-y-4", className)} {...props}>
      <div className="flex justify-between items-center">
        <Shimmer className="h-6 w-32 rounded" />
        <Shimmer className="h-4 w-20 rounded" />
      </div>
      <div className="h-64 bg-[#111111] border border-[#323232]/50 rounded-lg p-4">
        <div className="h-full flex items-end justify-between space-x-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <Shimmer key={i} className="w-full rounded-t" style={{ height: `${Math.random() * 80 + 20}%` }} />
          ))}
        </div>
      </div>
    </div>
  )
}
