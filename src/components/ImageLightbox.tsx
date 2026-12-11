import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

type ImageLightboxProps = {
  src: string
  alt: string
  closeLabel?: string
  onClose: () => void
}

export default function ImageLightbox({ src, alt, closeLabel = 'Close', onClose }: ImageLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-wp-forest/95 p-4 sm:p-8"
      onClick={onClose}
    >
      <button
        ref={closeButtonRef}
        type="button"
        aria-label={closeLabel}
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-yellow sm:right-6 sm:top-6"
        onClick={onClose}
      >
        <X size={24} aria-hidden="true" />
      </button>

      <img
        src={src}
        alt={alt}
        className="max-h-[92vh] max-w-full object-contain shadow-2xl"
        loading="eager"
        decoding="async"
        onClick={(event) => event.stopPropagation()}
      />
    </div>
  )
}
