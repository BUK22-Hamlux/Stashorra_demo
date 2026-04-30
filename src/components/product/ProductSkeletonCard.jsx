const ProductSkeletonCard = () => {
  return (
    <div className="relative overflow-hidden bg-background space-y-2 p-4 rounded-lg shadow-md">
      <div className="w-full h-48 bg-gray-200 rounded-md" />
      <div className="h-3 w-1/3 bg-gray-200 rounded" />
      <div className="h-5 w-3/4 bg-gray-200 rounded" />

      <div className="flex justify-between items-center pt-2">
        <div className="h-5 w-1/3 bg-gray-200 rounded" />
        <div className="h-10 w-10 bg-gray-200 rounded-xl" />
      </div>

      {/* shimmer overlay */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-lg">
        <div className="h-full w-1/2 bg-linear-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
      </div>
    </div>
  );
};

export default ProductSkeletonCard;
