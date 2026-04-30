const conditionStyles = {
  "Very Good": "bg-green-100 text-green-700 border border-green-200",
  Good: "bg-blue-100 text-blue-700 border border-blue-200",
  Fair: "bg-yellow-100 text-yellow-700 border border-yellow-200",
};

const Badge = ({ label }) => {
  const styles =
    conditionStyles[label] ??
    "bg-gray-100 text-gray-600 border border-gray-200";

  return (
    <span
      className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full ${styles}`}
    >
      {label}
    </span>
  );
};

export default Badge;
