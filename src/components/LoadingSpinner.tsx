export function LoadingSpinner() {
  return (
    <div className="flex items-center space-x-2">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      <span className="text-gray-600">Loading books...</span>
    </div>
  );
}