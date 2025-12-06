interface CategoryCircleProps {
  color: 'orange' | 'pink' | 'coral';
}

const CategoryCircle = ({ color }: CategoryCircleProps) => {
  const gradients = {
    orange: {
      gradient1: { start: '#FFB347', end: '#FF8C42' },
      gradient2: { start: '#FFA500', mid: '#FFE5CC', end: '#FFB347' }
    },
    pink: {
      gradient1: { start: '#FF97E7', end: '#FF66B9' },
      gradient2: { start: '#FF8FE1', mid: '#FFDDFE', end: '#FF9DE5' }
    },
    coral: {
      gradient1: { start: '#FF6B6B', end: '#FF4757' },
      gradient2: { start: '#FF7979', mid: '#FFE0E0', end: '#FF8787' }
    }
  };

  const colorScheme = gradients[color];
  const gradientId = `${color}-${Math.random()}`;

  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg"
      width="100%" 
      height="100%" 
      viewBox="0 0 21 21" 
      fill="none"
    >
      <circle cx="8" cy="8" r="8" fill={`url(#paint0_${gradientId})`} />
      <circle cx="8" cy="8" r="8" fill={`url(#paint1_${gradientId})`} />
      <defs>
        <radialGradient 
          id={`paint0_${gradientId}`}
          cx="0" 
          cy="0" 
          r="1" 
          gradientUnits="userSpaceOnUse" 
          gradientTransform="translate(17.3359 3.5) rotate(132.797) scale(18.3984)"
        >
          <stop stopColor={colorScheme.gradient1.start} />
          <stop offset="1" stopColor={colorScheme.gradient1.end} />
        </radialGradient>
        <radialGradient 
          id={`paint1_${gradientId}`}
          cx="0" 
          cy="0" 
          r="1" 
          gradientUnits="userSpaceOnUse" 
          gradientTransform="translate(5.33594 17) rotate(-47.7263) scale(22.2991)"
        >
          <stop stopColor={colorScheme.gradient2.start} />
          <stop offset="0.45" stopColor={colorScheme.gradient2.mid} />
          <stop offset="1" stopColor={colorScheme.gradient2.end} />
        </radialGradient>
      </defs>
    </svg>
  );
};

export default CategoryCircle;