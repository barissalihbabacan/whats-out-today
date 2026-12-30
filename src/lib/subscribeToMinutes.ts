export function subscribeToMinutes(onChange: () => void): () => void {
  const timer = window.setInterval(onChange, 60_000);

  return () => {
    window.clearInterval(timer);
  };
}
