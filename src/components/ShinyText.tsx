type ShinyTextProps = {
  text: string;
  disabled?: boolean;
  speed?: number;
  className?: string;
  variant?: 'light' | 'dark';
};

export default function ShinyText({
  text,
  disabled = false,
  speed = 4,
  className = '',
  variant = 'light',
}: ShinyTextProps) {
  const animationDuration = `${speed}s`;
  const gradientClasses =
    variant === 'dark'
      ? 'from-emerald-900 via-emerald-700 to-emerald-900'
      : 'from-emerald-100/75 via-white to-emerald-100/75';

  return (
    <span
      className={`inline-block ${
        disabled
          ? ''
          : `bg-clip-text text-transparent bg-gradient-to-r ${gradientClasses} bg-[length:200%_100%] animate-shine`
      } ${className}`}
      style={{
        animationDuration,
      }}
    >
      {text}
    </span>
  );
}
