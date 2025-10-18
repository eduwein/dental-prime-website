interface WaveProps {
  variant?: 'top' | 'bottom';
  color?: string;
  className?: string;
}

export default function Wave({ variant = 'bottom', color = '#FCCBAD', className = '' }: WaveProps) {
  return (
    <div className={`relative w-full ${className}`} style={{ marginTop: '-1px', marginBottom: '-1px' }}>
      <svg
        className="w-full h-16 md:h-20 block"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d={
            variant === 'bottom'
              ? "M0,0 C150,100 350,0 600,50 C850,100 1050,0 1200,50 L1200,120 L0,120 Z"
              : "M0,120 C150,20 350,120 600,70 C850,20 1050,120 1200,70 L1200,0 L0,0 Z"
          }
          fill={color}
        />
      </svg>
    </div>
  );
}
