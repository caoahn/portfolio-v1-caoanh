import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { cn } from '@/lib/utils'

type ProjectImageProps = {
  src?: string
  alt: string
  className?: string
  imageClassName?: string
}

const ProjectImage = ({ src, alt, className, imageClassName }: ProjectImageProps) => {
  const [hasError, setHasError] = useState(false)
  const shouldShowImage = Boolean(src) && !hasError

  return (
    <div className={cn('relative flex h-full w-full items-center justify-center overflow-hidden bg-muted', className)}>
      {shouldShowImage ? (
        <img
          src={src}
          alt={alt}
          onError={() => setHasError(true)}
          className={cn('h-full w-full object-cover', imageClassName)}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 border border-dashed border-border/70 bg-muted/60 p-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background text-muted-foreground shadow-sm">
            <ImageOff className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Private project</p>
            <p className="text-xs text-muted-foreground">Screenshot unavailable</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProjectImage
