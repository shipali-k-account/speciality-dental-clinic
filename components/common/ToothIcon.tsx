interface ToothIconProps {
  className?: string;
}

export default function ToothIcon({ className = "h-6 w-6" }: ToothIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 5.2c-1.6-1.7-4.2-2.3-6-1.2C3.7 5.2 3.2 7.9 4 10.8c.8 3 1.3 4.2 1.8 6.4.5 2.2 1 4.1 2.4 4.1 1.6 0 1.6-2.6 2.2-4.7.4-1.4 1-2.6 1.6-2.6s1.2 1.2 1.6 2.6c.6 2.1.6 4.7 2.2 4.7 1.4 0 1.9-1.9 2.4-4.1.5-2.2 1-3.4 1.8-6.4.8-2.9.3-5.6-2-6.8-1.8-1.1-4.4-.5-6 1.2Z" />
    </svg>
  );
}
