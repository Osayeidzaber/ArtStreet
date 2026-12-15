export default function Loading() {
  return (
    <div className="grid min-h-svh place-items-center" role="status" aria-label="Loading">
      <div className="h-px w-40 overflow-hidden bg-line">
        <div className="h-full w-1/3 animate-[loading_1s_ease-in-out_infinite] bg-accent" />
      </div>
    </div>
  );
}
