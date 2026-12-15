export function FitFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex min-h-dvh items-center justify-center px-4 pt-24 pb-8 sm:px-8 sm:pb-10 ${className ?? ""}`}
    >
      <div className="flex w-full max-w-7xl flex-col items-stretch text-center">
        {children}
      </div>
    </div>
  );
}
