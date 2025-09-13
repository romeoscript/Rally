interface LoaderProps {
  size?: "sm" | "md" | "lg"
  text?: string
  fullScreen?: boolean
}

export function Loader({ size = "md", text, fullScreen = false }: LoaderProps) {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  }

  const textSizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  }

  const LoaderContent = () => (
    <div className="flex flex-col items-center justify-center space-y-3">
      <div className="relative">
        {/* Outer ring */}
        <div className={`${sizeClasses[size]} border-2 border-gray-600 rounded-full animate-spin`}>
          <div className="absolute top-0 left-0 w-full h-full border-2 border-transparent border-t-[#FA9B51] rounded-full animate-spin"></div>
        </div>

        {/* Inner dot */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-1 h-1 bg-[#FA9B51] rounded-full animate-pulse"></div>
        </div>
      </div>

      {text && <p className={`text-gray-300 font-plex ${textSizeClasses[size]} animate-pulse`}>{text}</p>}
    </div>
  )

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center">
        <LoaderContent />
      </div>
    )
  }

  return <LoaderContent />
}

// Page-specific loader for dashboard transitions
export function PageLoader({ text = "Loading..." }: { text?: string }) {
  return (
    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-40 flex items-center justify-center">
      <div className="bg-black/90 border border-[#323232]/50 rounded-lg p-6">
        <Loader size="lg" text={text} />
      </div>
    </div>
  )
}
