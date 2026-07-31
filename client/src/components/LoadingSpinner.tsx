type Props = {
  label?: string;
};

export function LoadingSpinner({ label = "Loading..." }: Props) {
  return (
    <div className="fmp-loading" role="status" aria-live="polite">
      <span className="fmp-spinner" />
      <span>{label}</span>
    </div>
  );
}

export default LoadingSpinner;
