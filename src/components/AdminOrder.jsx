import { useState } from "react";
import { GetAllOrder } from "../hook/getAdminOrder";
import { GetAllProducts } from "../hook/GetAllProducts";
import { GetUser } from "../hook/GetUser";
import { InputField } from "./InputField";
import { Navbar } from "./Navbar";
import "./page.css";

export const AdminOrder = () => {
  const { data: Order = [], isLoading: pageLoading } = GetAllOrder();
  const { data: Users = [] } = GetUser();
  const { data: Product = [], isLoading: loading } = GetAllProducts();

  const [searchProduct, setSearchProduct] = useState("");

  const filterOrder = Order.filter((item) =>
    item.id.toLowerCase().includes(searchProduct.toLowerCase())
  );

  if (loading || pageLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <i className="fa-solid fa-spinner fa-spin text-4xl text-purple-600"></i>

          <p className="mt-4 text-lg font-semibold text-gray-700">
            Loading Order...
          </p>

          <p className="text-sm text-gray-500 mt-1">Please wait a moment</p>
        </div>
      </div>
    );
  }

  return (
    <div className="font-inherit ">
      <Navbar />

      <div className="px-3 sm:px-4 md:px-6 mt-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="w-full lg:w-auto">
          <a href="/admindashboard">
            <p className="text-purple-600 cursor-pointer">
              <i className="fa-solid fa-arrow-left pr-2"></i> Back to Dashboard
            </p>
          </a>

          <h1 className="font-bold text-2xl sm:text-3xl">Order Management</h1>

          <p className="text-sm text-gray-600 mt-1">
            Track, manage and update all customer orders across the platform
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm mx-3 sm:mx-4 md:mx-6 mt-6 border border-[#dcdcdc]">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 p-5 border-b border-gray-100">
          <div>
            <h1 className="font-bold text-2xl sm:text-3xl">All Orders</h1>
            <p className="text-sm text-gray-600 mt-1">
              Search and filter customer orders easily
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative w-full sm:w-[220px]">
              <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
              <InputField
                type="text"
                placeholder="Search orders by id..."
                className="w-full pl-9 pr-3 py-2 border border-[#dcdcdc] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                value={searchProduct}
                onChange={(e) => setSearchProduct(e.target.value)}
              />
            </div>

            <div className="relative w-full sm:w-[180px]">
              <i className="fa-solid fa-filter absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
              <select className="w-full pl-9 pr-6 py-2 border bg-white border-[#dcdcdc] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-200">
                <option>All Orders</option>
                <option>Delivered</option>
                <option>Pending</option>
                <option>Cancelled</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead className="bg-gray-50 border-b border-[#dcdcdc]">
              <tr>
                <th className="p-4 text-left text-sm font-semibold">
                  Order ID
                </th>
                <th className="p-4 text-left text-sm font-semibold">
                  Customer
                </th>
                <th className="p-4 text-left text-sm font-semibold">
                  Products
                </th>
                <th className="p-4 text-left text-sm font-semibold">Date</th>
                <th className="p-4 text-left text-sm font-semibold">Total</th>
                <th className="p-4 text-left text-sm font-semibold">Payment</th>
                <th className="p-4 text-left text-sm font-semibold">Status</th>
                <th className="p-4 text-left text-sm font-semibold">Action</th>
              </tr>
            </thead>

            <tbody>
              {filterOrder.map((item) => {
                const user = Users.find((u) => u.id === item.userId);

                let colorStatus = {};

                if (item.status === "Pending") {
                  colorStatus = {
                    color: "green",
                    backgroundColor: "#d1fae5",
                  };
                } else if (item.status === "Delivered") {
                  colorStatus = {
                    color: "purple",
                    backgroundColor: "#ede9fe",
                  };
                } else if (item.status === "Shipping") {
                  colorStatus = {
                    color: "orange",
                    backgroundColor: "#ffedd5",
                  };
                } else if (item.status === "Cancelled") {
                  colorStatus = {
                    color: "white",
                    backgroundColor: "#ef4444",
                  };
                } else {
                  colorStatus = {
                    color: "black",
                    backgroundColor: "#e5e7eb",
                  };
                }

                return (
                  <tr
                    className="border-b border-[#dcdcdc] hover:bg-gray-50 transition"
                    key={item.id}
                  >
                    <td className="p-3 sm:p-4 font-medium">{item.id}</td>

                    <td className="p-3 sm:p-4 text-gray-600">
                      {user?.fullName}
                    </td>

                    <td className="p-3 sm:p-4 text-gray-600">
                      {item.products?.map((op) => {
                        const product = Product.find(
                          (p) => p.id === op.productId
                        );

                        return (
                          <div key={op.productId}>
                            {product?.productName} (x{op.quantity})
                          </div>
                        );
                      })}
                    </td>

                    <td className="p-3 sm:p-4 text-gray-600">
                      {item.orderDate}
                    </td>

                    <td className="p-3 sm:p-4 text-gray-600">
                      PKR {item.totalPrice}
                    </td>

                    <td className="p-3 sm:p-4 text-gray-600">Paid</td>

                    <td className="p-3 sm:p-4">
                      <span
                        className="px-3 py-1 text-xs rounded-full"
                        style={colorStatus}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="p-3 sm:p-4">
                      <a href={`/adminshoworder/${item.id}`}>
                        <i className="fa-solid fa-eye text-blue-500 p-2 border rounded-md hover:bg-blue-50"></i>
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
