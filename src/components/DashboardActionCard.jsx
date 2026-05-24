export const DashboardAction = ({
  href,
  icon,
  title,
  subtitle,
  bgColor,
  textColor,
}) => {
  return (
    <a href={href}>
      <div className="bg-white border border-[#e5e7eb] shadow-sm p-5 rounded-xl hover:shadow-md transition cursor-pointer">
        <div className="flex items-center gap-4">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center shadow ${bgColor}`}
          >
            <i className={`${icon} ${textColor} text-xl`}></i>
          </div>

          <div className="flex flex-col">
            <h3 className="text-md font-medium text-gray-700">{title}</h3>

            <p className="text-xs font-medium text-gray-600 mt-1">{subtitle}</p>
          </div>
        </div>
      </div>
    </a>
  );
};
