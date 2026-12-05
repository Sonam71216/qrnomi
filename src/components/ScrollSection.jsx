import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const variantClassMap = {
  up: '',
  left: 'qrn-reveal--left',
  right: 'qrn-reveal--right',
  zoom: 'qrn-reveal--zoom',
};

const ScrollSection = ({
  children,
  variant = 'up',
  delayClass = '',
  className = '',
  threshold = 0.15,
  once = true,
}) => {
  const { ref, isVisible } = useScrollReveal({ threshold, once });
  const variantClass = variantClassMap[variant] || '';

  return (
    <div
      ref={ref}
      className={`qrn-reveal ${variantClass} ${delayClass} ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  );
};

export default ScrollSection;