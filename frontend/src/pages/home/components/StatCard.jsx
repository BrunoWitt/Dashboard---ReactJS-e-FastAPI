const StatCard = ({ title, value, percentage, positive, period }) => {
  return (
    <div className="border rounded-xl p-5 shadow-sm bg-white flex flex-col gap-2">
      <span className="text-gray-600 text-sm">{title}</span>

      <span className="text-3xl font-bold">
        ${Number(value).toLocaleString()}
      </span>

      <span className="text-xs text-gray-500">{period}</span>
    </div>
  );
};

export default StatCard;
