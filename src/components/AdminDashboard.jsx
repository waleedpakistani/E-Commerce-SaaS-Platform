import { CreateUser } from "../hook/CreateUser";
import { GetAllOrder } from "../hook/getAdminOrder";
import { GetAllProducts } from "../hook/GetAllProducts";
import { getOrder } from "../hook/GetOrder";
import { GetUser } from "../hook/GetUser";
import { DashboardCard } from "./DashboardCard";
import { Navbar } from "./Navbar";
import "./page.css";

export const AdminDashboard = () => {
  const userId = localStorage.getItem("userId");
  const { data: Users = [] } = GetUser(userId);
  const { data: Order = [], isLoading: loading } = GetAllOrder();
  const { data: Products = [], isLoading: pageLoading } = GetAllProducts();

  const filterUsers = Users.filter(
    (item) => item.accountType === "Buyer" || item.accountType === "Seller"
  );

  const currentUser = Users?.find((item) => item.id === userId);

  const totalPrice = Order.flatMap((order) => order.products).reduce(
    (sum, item) => {
      const product = Products.find(
        (p) => String(p.id) === String(item.productId)
      );

      if (!product) return sum;

      return sum + Number(product.productPrice || 0);
    },
    0
  );

  if (loading || pageLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <i className="fa-solid fa-spinner fa-spin text-4xl text-purple-600"></i>

          <p className="mt-4 text-lg font-semibold text-gray-700">
            Loading Dashboard...
          </p>

          <p className="text-sm text-gray-500 mt-1">Please wait a moment</p>
        </div>
      </div>
    );
  }

  return (
    <div className="font-inherit">
      <Navbar />

      <div className="px-5 mt-6">
        <h1 className="font-bold text-2xl md:text-3xl">
          Welcome back,{currentUser?.fullName}!
        </h1>

        <p className="text-gray-600 text-sm md:text-base mt-2">
          Here's what's happening with your store today.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 px-5">
        <a href="/adminproducts">
          <DashboardCard
            title="Total Products"
            value={Products.length}
            subtitleChild="Products in store"
            subtitle="View all products"
            icon="fa-solid fa-bag-shopping"
            bgColor="bg-purple-600"
          />
        </a>

        <a href="/adminorders">
          <DashboardCard
            title="Total Orders"
            value={Order.length}
            subtitleChild="All orders placed"
            subtitle="View all orders"
            icon="fa-solid fa-bag-shopping"
            bgColor="bg-green-600"
            textColor="text-green-600"
          />
        </a>

        <a href="/admincustomer">
          <DashboardCard
            title="Total Customers"
            value={filterUsers.length}
            subtitleChild="All registered users"
            subtitle="View all customers"
            icon="fa-solid fa-user"
            bgColor="bg-orange-600"
            textColor="text-orange-600"
          />
        </a>

        <div className="bg-white border border-[#e5e7eb] shadow-sm p-5 rounded-xl hover:shadow-md transition">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center shadow">
              <i className="fa-solid fa-sack-dollar text-white text-xl"></i>
            </div>

            <div className="flex flex-col flex-1">
              <h3 className="text-md font-medium text-gray-700">Total Sales</h3>
              <h1 className="text-3xl font-semibold text-black">
                {" "}
                PKR {(totalPrice + (totalPrice * 5) / 100).toFixed(2)}
              </h1>
              <p className="text-sm text-gray-500 mt-1">Overall revenue</p>
            </div>
          </div>

          <div className="flex justify-end mt-4">
            <div className="flex items-center gap-1 cursor-pointer">
              <p className="text-sm text-blue-500">View Reports</p>
              <i className="fa-solid fa-arrow-right text-blue-500 text-xs"></i>
            </div>
          </div>
        </div>
      </div>

      <div className="ml-5 mr-5 mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <div className="bg-white border border-[#e5e7eb] p-5 rounded-lg shadow-md w-full">
          <div className="flex justify-between items-center mb-4">
            <h1 className="font-bold text-2xl">Recent Users</h1>
            <p className="text-sm font-medium text-blue-500 cursor-pointer">
              View all
            </p>
          </div>

          <div className="space-y-4">
            {filterUsers.map((item) => (
              <div
                className="flex items-center justify-between border-b border-gray-100 pb-3"
                key={item.id}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                    {item.fullName?.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {item.fullName}
                    </h3>
                    <p className="text-sm text-gray-500">{item.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">{item.date}</p>
                  <span className="inline-block mt-1 px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full">
                    Active
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#e5e7eb] p-5 rounded-lg shadow-md w-full">
          <div className="flex justify-between items-center mb-4">
            <h1 className="font-bold text-2xl">Recent Orders</h1>
            <p className="text-sm font-medium text-blue-500 cursor-pointer">
              View all
            </p>
          </div>

          <div className="space-y-4">
            {Order.map((item) => {
              let colorStatus = {};

              if (item.status === "Pending") {
                colorStatus.color = "green";
                colorStatus.backgroundColor = "#d1fae5";
              } else if (item.status === "Delivered") {
                colorStatus.color = "purple";
                colorStatus.backgroundColor = "#ede9fe";
              } else if (item.status === "Shipping") {
                colorStatus.color = "orange";
                colorStatus.backgroundColor = "#ffedd5";
              } else if (item.status === "Cancelled") {
                colorStatus.color = "white";
                colorStatus.backgroundColor = "#ef4444";
              } else {
                colorStatus.color = "black";
                colorStatus.backgroundColor = "#e5e7eb";
              }
              const user = Users.find((u) => u.id === item.userId);
              return (
                <div
                  className="flex items-center justify-between border-b border-gray-100 pb-3"
                  key={item.id}
                >
                  <div>
                    <h3 className="font-semibold text-gray-800">{item.id}</h3>
                    <p className="text-sm text-gray-500">{user?.fullName}</p>
                  </div>
                  <span
                    className="px-2 py-1 text-xs font-medium text-purple-700 bg-purple-100 rounded-full"
                    style={colorStatus}
                  >
                    {item.status}
                  </span>
                  <div className="text-right">
                    <p className="text-md font-medium text-black">
                      PKR {item.totalPrice}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="bg-white border border-[#e5e7eb] p-5 rounded-lg shadow-md w-full">
          <div className="flex justify-between items-center mb-4">
            <h1 className="font-bold text-2xl">System Overview</h1>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                  <i className="fa-solid fa-circle-check text-xl"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">System Status</h3>
                  <p className="text-sm text-gray-500">
                    Everything is running smoothly
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-block mt-1 px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full">
                  Healthy
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold">
                  <i className="fa-solid fa-shield-halved text-xl"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Security</h3>
                  <p className="text-sm text-gray-500">Your system is secure</p>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-block mt-1 px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full">
                  Secure
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center text-white font-bold">
                  <i className="fa-solid fa-database text-xl"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Database</h3>
                  <p className="text-sm text-gray-500">
                    Last backup.May 20,2025 10:33 AM
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-block mt-1 px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full">
                  Up to date
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
                  <i className="fa-solid fa-cloud text-xl"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Storage</h3>
                  <p className="text-sm text-gray-500">
                    46.5 GB used of 100 GB
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-block mt-1 px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full">
                  46% used
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
