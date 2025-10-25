import { ReactNode } from 'react';
import { useIntersectionObserver } from './hooks/useIntersectionObserver';

interface AnimatedSectionProps {
  children: ReactNode;
  animation?: 'fade-in-up' | 'fade-in' | 'slide-in-left' | 'slide-in-right';
  delay?: 'delay-100' | 'delay-200' | 'delay-300' | 'delay-400' | '';
  className?: string;
  threshold?: number;
  onClick?: () => void;
}

export const AnimatedSection = ({ 
  children, 
  animation = 'fade-in-up',
  delay = '',
  className = '',
  threshold = 0.1,
  onClick
}: AnimatedSectionProps) => {
  const { elementRef, shouldAnimate } = useIntersectionObserver({
    threshold,
    triggerOnce: true
  });

  const animationClass = shouldAnimate ? `animate-${animation}` : 'opacity-0';
  const delayClass = delay ? `animate-${delay}` : '';

  return (
    <div 
      ref={elementRef}
      className={`${animationClass} ${delayClass} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};