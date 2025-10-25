import image_f384f0f3f53a456b39e13feee5bf054d600ef320 from 'figma:asset/f384f0f3f53a456b39e13feee5bf054d600ef320.png';
import React, { useState } from 'react'

const ERROR_IMG_SRC =
  image_f384f0f3f53a456b39e13feee5bf054d600ef320

export function ImageWithFallback(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [didError, setDidError] = useState(false)

  const handleError = () => {
    setDidError(true)
  }

  const { src, alt, style, className, ...rest } = props

  return didError ? (
    <div
      className={`inline-block bg-gray-100 text-center align-middle ${className ?? ''}`}
      style={style}
    >
      <div className="flex items-center justify-center w-full h-full">
        <img src={ERROR_IMG_SRC} alt="Error loading image" {...rest} data-original-url={src} />
      </div>
    </div>
  ) : (
    <img src={src} alt={alt} className={className} style={style} {...rest} onError={handleError} />
  )
}
