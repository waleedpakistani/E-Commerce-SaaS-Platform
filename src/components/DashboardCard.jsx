export const DashboardCard = ({
  title,
  value,
  subtitle,
  subtitleChild,
  icon,
  bgColor,
}) => {
  return (
    <div className="bg-white border border-[#e5e7eb] shadow-sm p-5 rounded-xl hover:shadow-md transition">
      <div className="flex items-center gap-4">
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center shadow ${bgColor}`}
        >
          <i className={`${icon} text-white text-xl`}></i>
        </div>

        <div className="flex flex-col flex-1">
          <h3 className="text-md font-medium text-gray-700">{title}</h3>

          <h1 className="text-3xl font-semibold text-black">{value}</h1>

          <p className="text-sm text-gray-500 mt-1">{subtitleChild}</p>
        </div>
      </div>

      <div className="flex justify-end mt-4">
        <div className="flex items-center gap-1 cursor-pointer">
          <p className="text-sm text-blue-500">{subtitle}</p>

          <i className="fa-solid fa-arrow-right text-blue-500 text-xs"></i>
        </div>
      </div>
    </div>
  );
};
