import { cn } from '@/lib/utils';

type LoadingSpinnerProps = {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
};

export function LoadingSpinner({ className, size = 'md' }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-2',
    lg: 'h-12 w-12 border-4',
  };

  return (
    <div
      className={cn(
        'animate-spin rounded-full border-t-2 border-b-2 border-indigo-500',
        sizeClasses[size],
        className
      )}
      role="status"
    >
      <span className="sr-only">Carregando...</span>
    </div>
  );
}

type LoadingPageProps = {
  fullScreen?: boolean;
  className?: string;
};

export function LoadingPage({ fullScreen = true, className }: LoadingPageProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-center bg-white dark:bg-gray-900',
        fullScreen ? 'min-h-screen' : 'min-h-[50vh]',
        className
      )}
    >
      <LoadingSpinner size="lg" />
    </div>
  );
}

type LoadingOverlayProps = {
  isLoading: boolean;
  children: React.ReactNode;
  className?: string;
};

export function LoadingOverlay({
  isLoading,
  children,
  className,
}: LoadingOverlayProps) {
  if (!isLoading) return <>{children}</>;

  return (
    <div className="relative">
      <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/70 dark:bg-gray-900/70">
        <LoadingSpinner size="md" />
      </div>
      <div className={cn('opacity-30', className)}>{children}</div>
    </div>
  );
}
