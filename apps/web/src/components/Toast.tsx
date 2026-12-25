type ToastProps = {
  message: string | undefined;
};

export function Toast({ message }: ToastProps) {
  const isVisible = message !== undefined;

  return (
    <div
      aria-hidden={!isVisible}
      aria-live="polite"
      className={`sound-notification${isVisible ? " is-visible" : ""}`}
      role="status"
    >
      {message}
    </div>
  );
}