import { useState } from "react";
import { getSellerInfo } from "../hook/getUserInfo";
import { Button } from "./Button";
import { InputField } from "./InputField";
import { Navbar } from "./Navbar";
import "./page.css";
import { getSellerOrder } from "../hook/getSellerOrder";
import { GetAllProducts } from "../hook/GetAllProducts";

export const ManageCustomer = () => {
  const userId = localStorage.getItem("userId");
  const { data: customerData = [], isLoading: customerLoading } =
    getSellerInfo(userId);

  const { data: Order = [], isLoading: orderLoading } = getSellerOrder(userId);

  const { data: Products = [], isLoading: productLoading } = GetAllProducts();

  const [searchCustomer, setSearchCustomer] = useState("");

  if (customerLoading || orderLoading || productLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <i className="fa-solid fa-spinner fa-spin text-4xl text-purple-600"></i>

          <p className="mt-4 text-lg font-semibold text-gray-700">
            Loading Customers...
          </p>

          <p className="text-sm text-gray-500 mt-1">Please wait a moment</p>
        </div>
      </div>
    );
  }

  const filterCustomer = customerData.filter((item) =>
    item.fullName.toLowerCase().includes(searchCustomer.toLowerCase())
  );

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
      <div className="ml-5 mt-6">
        <a href="/dashboard">
          <p className="text-purple-600 cursor-pointer">
            {" "}
            <i className="fa-solid fa-arrow-left pr-2"></i> Back to Dashboard
          </p>
        </a>
        <h1 className="font-bold text-3xl text-black">Customer Overview</h1>
        <p className="text-sm text-gray-600 font-normal mt-2">
          Manage your customer list,new customer,active customer and revenue
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 px-5">
        <div className="bg-white border border-[#e5e7eb] shadow-sm p-5 rounded-xl hover:shadow-md transition">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center shadow">
              <i className="fa-solid fa-user-group text-white text-xl"></i>
            </div>
            <div className="flex flex-col">
              <h3 className="text-md font-medium text-gray-700">
                Total Customers
              </h3>
              <h1 className="text-3xl font-semibold text-black">
                {filterCustomer.length}
              </h1>
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#e5e7eb] shadow-sm p-5 rounded-xl hover:shadow-md transition">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center shadow">
              <i className="fa-solid fa-user-check text-white text-xl"></i>
            </div>
            <div className="flex flex-col">
              <h3 className="text-md font-medium text-gray-700">
                New Customer
              </h3>
              <h1 className="text-3xl font-semibold text-black">
                {filterCustomer.length}
              </h1>
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#e5e7eb] shadow-sm p-5 rounded-xl hover:shadow-md transition">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-orange-600 flex items-center justify-center shadow">
              <i className="fa-solid fa-user-check text-white text-xl"></i>
            </div>
            <div className="flex flex-col">
              <h3 className="text-md font-medium text-gray-700">
                Active Customers
              </h3>
              <h1 className="text-3xl font-semibold text-black">0</h1>
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#e5e7eb] shadow-sm p-5 rounded-xl hover:shadow-md transition">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center shadow">
              <i className="fa-solid fa-sack-dollar text-white text-xl"></i>
            </div>
            <div className="flex flex-col">
              <h3 className="text-md font-medium text-gray-700">
                Revenue Customers
              </h3>
              <h1 className="text-3xl font-semibold text-black">
                PKR {(totalPrice + (totalPrice * 5) / 100).toFixed(2)}
              </h1>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm mx-3 sm:mx-4 md:mx-6 mt-5 border border-gray-200 overflow-x-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 px-4 sm:px-5 pt-5">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            Customers
          </h1>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-4 sm:px-5 mt-4">
          <div className="relative w-full sm:w-[380px]">
            <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
            <InputField
              type="text"
              placeholder="Search by name"
              className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400"
              value={searchCustomer}
              onChange={(e) => setSearchCustomer(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-5 w-full overflow-x-auto">
          <table className="w-full min-w-[750px]">
            <thead className="bg-gray-50 border-y border-gray-200">
              <tr>
                <th className="p-3 sm:p-4 text-left text-sm font-semibold text-gray-600">
                  Customer
                </th>
                <th className="p-3 sm:p-4 text-left text-sm font-semibold text-gray-600">
                  Email
                </th>
                <th className="p-3 sm:p-4 text-left text-sm font-semibold text-gray-600">
                  Phone
                </th>
                <th className="p-3 sm:p-4 text-left text-sm font-semibold text-gray-600">
                  Location
                </th>
                <th className="p-3 sm:p-4 text-left text-sm font-semibold text-gray-600">
                  Order Date
                </th>
                <th className="p-3 sm:p-4 text-left text-sm font-semibold text-gray-600">
                  Spend (PKR)
                </th>
                <th className="p-3 sm:p-4 text-left text-sm font-semibold text-gray-600">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {filterCustomer.map((item) => (
                <tr
                  className="border-b border-gray-100 hover:bg-gray-50 transition"
                  key={item.id}
                >
                  <td className="p-3 sm:p-4 font-medium text-gray-800 whitespace-nowrap">
                    {item.fullName}
                  </td>

                  <td className="p-3 sm:p-4 text-gray-600 text-sm whitespace-nowrap">
                    {item.email}
                  </td>

                  <td className="p-3 sm:p-4 text-gray-600 text-sm whitespace-nowrap">
                    {item.contactNumber}
                  </td>

                  <td className="p-3 sm:p-4 text-gray-600 text-sm whitespace-nowrap">
                    {item.addressLine1}
                  </td>

                  <td className="p-3 sm:p-4 text-gray-600 text-sm whitespace-nowrap">
                    {item.shippingDate}
                  </td>

                  <td className="p-3 sm:p-4 text-gray-600 text-sm whitespace-nowrap">
                    PKR {(totalPrice + (totalPrice * 5) / 100).toFixed(2)}
                  </td>

                  <td className="p-3 sm:p-4 whitespace-nowrap">
                    <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700">
                      Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
