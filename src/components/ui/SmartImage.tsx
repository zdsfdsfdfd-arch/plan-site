import { useEffect, useRef, useState } from 'react'
import { ImageOff } from 'lucide-react'
import { unsplashSrcSet, unsplashUrl } from '../../lib/images'

interface SmartImageProps {
  photo: string
  alt: string
  className?: string
  imgClassName?: string
  sizes?: string
  priority?: boolean
  fallbackLabel?: string
}

// Картинка со скелетоном на время загрузки и заглушкой, если фото не загрузилось
export function SmartImage({
  photo,
  alt,
  className = '',
  imgClassName = '',
  sizes = '100vw',
  priority = false,
  fallbackLabel,
}: SmartImageProps) {
  const ref = useRef<HTMLImageElement>(null)
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading')

  // картинка из кэша может загрузиться раньше, чем React повесит onLoad
  useEffect(() => {
    const img = ref.current
    if (img && img.complete && img.naturalWidth > 0) setStatus('loaded')
  }, [])

  return (
    <div className={`relative overflow-hidden bg-paper-2 ${className}`}>
      {status === 'loading' && <div aria-hidden="true" className="skeleton absolute inset-0" />}

      {status === 'error' ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[linear-gradient(135deg,var(--color-ocean-2),var(--color-ocean)_55%,var(--color-sand))] p-6 text-center text-paper"
        >
          <ImageOff className="h-6 w-6 opacity-80" strokeWidth={1.5} />
          {fallbackLabel && <span className="eyebrow opacity-90">{fallbackLabel}</span>}
        </div>
      ) : (
        <img
          ref={ref}
          src={unsplashUrl(photo)}
          srcSet={unsplashSrcSet(photo)}
          sizes={sizes}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  )
}
