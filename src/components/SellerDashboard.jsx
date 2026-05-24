import { Navbar } from "./Navbar";
import { DashboardCard } from "./DashboardCard";
import "./page.css";
import { DashboardAction } from "./DashboardActionCard";
import { GetUser } from "../hook/GetUser";
import { getUserProducts } from "../hook/GetUserProducts";
import { getSellerOrder } from "../hook/getSellerOrder";
import { getSellerInfo } from "../hook/getUserInfo";
import { GetAllProducts } from "../hook/GetAllProducts";

export const SellerDashboard = () => {
  let userId = localStorage.getItem("userId");
  const { data: users } = GetUser(userId);
  const { data: Order = [] } = getSellerOrder(userId);
  const { data: showProducts = [] } = getUserProducts(userId);
  const { data: customerData = [] } = getSellerInfo(userId);

  const { data: Products = [] } = GetAllProducts();

  const currentUser = users?.find((item) => item.id === userId);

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

  return (
    <div className="font-inherit">
      <Navbar />

      <div className="px-5 mt-6">
        <h1 className="font-bold text-2xl md:text-3xl">
          Welcome back, {currentUser?.fullName}!
        </h1>

        <p className="text-gray-600 text-sm md:text-base mt-2">
          Here's what's happening with your store today.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 px-5">
        <DashboardCard
          title="Total Products"
          value={showProducts.length}
          subtitle="View all products"
          icon="fa-solid fa-bag-shopping"
          bgColor="bg-purple-600"
          textColor="text-purple-600"
        />

        <DashboardCard
          title="Total Orders"
          value={Order.length}
          subtitle="View all orders"
          icon="fa-solid fa-bag-shopping"
          bgColor="bg-green-600"
          textColor="text-green-600"
        />

        <DashboardCard
          title="Total Customers"
          value={customerData.length}
          subtitle="View all customers"
          icon="fa-solid fa-user"
          bgColor="bg-orange-600"
          textColor="text-orange-600"
        />

        <div className="bg-white border border-[#e5e7eb] shadow-sm p-5 rounded-xl hover:shadow-md transition">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center shadow">
              <i className="fa-solid fa-sack-dollar text-white text-xl"></i>
            </div>
            <div className="flex flex-col">
              <h3 className="text-md font-medium text-gray-700">Total Sales</h3>
              <h1 className="text-3xl font-semibold text-black">
                PKR {(totalPrice + (totalPrice * 5) / 100).toFixed(2)}
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 mt-6">
        <h1 className="font-bold text-3xl">Quick Actions</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 px-5">
        <DashboardAction
          href="/products"
          icon="fa-solid fa-boxes-stacked"
          title="Add Product"
          subtitle="Add new product to your store"
          bgColor="bg-purple-100"
          textColor="text-purple-600"
        />

        <DashboardAction
          href="/manageorder"
          icon="fa-solid fa-clipboard-list"
          title="Manage Orders"
          subtitle="View and manage all orders"
          bgColor="bg-green-100"
          textColor="text-green-600"
        />

        <DashboardAction
          href="/managecustomer"
          icon="fa-solid fa-user"
          title="Manage Customers"
          subtitle="View and manage customers"
          bgColor="bg-orange-100"
          textColor="text-orange-600"
        />

        <DashboardAction
          href="/categories"
          icon="fa-solid fa-tag"
          title="Categories"
          subtitle="Manage your product categories"
          bgColor="bg-blue-100"
          textColor="text-blue-600"
        />
      </div>
    </div>
  );
};
