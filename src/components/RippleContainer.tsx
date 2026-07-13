import { type ReactNode, type MouseEvent } from 'react'
import { useRipple } from '../hooks/useRipple'

interface Props {
  children: ReactNode
  className?: string
  onClick?: (e: MouseEvent<HTMLElement>) => void
  [key: string]: unknown
}

export const RippleContainer = ({ children, className = '', onClick, ...rest }: Props) => {
  const createRipple = useRipple()

  const handleMouseDown = (e: MouseEvent<HTMLElement>) => {
    createRipple(e)
  }

  return (
    <div
      className={`ripple-container glass-hover ${className}`}
      onMouseDown={handleMouseDown}
      onClick={onClick}
      {...rest}
    >
      {children}
    </div>
  )
}
