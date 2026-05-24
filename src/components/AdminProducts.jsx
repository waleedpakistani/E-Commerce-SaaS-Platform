import { useState } from "react";
import { GetAllProducts } from "../hook/GetAllProducts";
import { GetUser } from "../hook/GetUser";
import { Navbar } from "./Navbar";
import "./page.css";
import { InputField } from "./InputField";
import { DeleteUserProducts } from "../hook/DeleteUserProducts";

export const AdminProducts = () => {
  const { data: Products = [], isLoading: pageLoading } = GetAllProducts();
  const { data: Users = [], isLoading: loading } = GetUser();

  const [deleteProducts] = DeleteUserProducts();

  const [searchProduct, setSearchProduct] = useState("");

  const filterProduct = Products.filter((item) =>
    item.productName.toLowerCase().includes(searchProduct.toLowerCase())
  );

  if (loading || pageLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <i className="fa-solid fa-spinner fa-spin text-4xl text-purple-600"></i>

          <p className="mt-4 text-lg font-semibold text-gray-700">
            Loading Products...
          </p>

          <p className="text-sm text-gray-500 mt-1">Please wait a moment</p>
        </div>
      </div>
    );
  }

  return (
    <div className="font-inherit">
      <Navbar />

      <div className="px-3 sm:px-4 md:px-6 mt-6">
        <a href="/admindashboard">
          <p className="text-purple-600 cursor-pointer">
            <i className="fa-solid fa-arrow-left pr-2"></i>
            Back to Dashboard
          </p>
        </a>

        <h1 className="font-bold text-2xl sm:text-3xl">Products Management</h1>

        <p className="text-sm text-gray-600 mt-1">
          View, monitor and manage all products across the platform
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm mx-3 sm:mx-4 md:mx-6 mt-5 border border-gray-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-5 border-b border-gray-100">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900">
              Inventory Overview
            </h1>

            <p className="text-sm text-gray-600 mt-1">
              Track stock levels, pricing and availability of all products in
              real time
            </p>
          </div>
          <InputField
            type="text"
            placeholder="Search product by name..."
            className="border border-[#dcdcdc] rounded-md py-2.5 px-4 text-sm text-left w-74"
            value={searchProduct}
            onChange={(e) => setSearchProduct(e.target.value)}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="p-4 text-left text-sm font-semibold text-gray-600">
                  Image
                </th>

                <th className="p-4 text-left text-sm font-semibold text-gray-600">
                  Product Name
                </th>

                <th className="p-4 text-left text-sm font-semibold text-gray-600">
                  Category
                </th>

                <th className="p-4 text-left text-sm font-semibold text-gray-600">
                  Seller
                </th>

                <th className="p-4 text-left text-sm font-semibold text-gray-600">
                  Price
                </th>

                <th className="p-4 text-left text-sm font-semibold text-gray-600">
                  Stock
                </th>

                <th className="p-4 text-left text-sm font-semibold text-gray-600">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filterProduct.map((item) => {
                const user = Users.find((u) => u.id === item.userId);
                return (
                  <tr
                    className="border-b border-gray-100 hover:bg-gray-50 transition"
                    key={item.id}
                  >
                    <td className="p-3 sm:p-4">
                      <img
                        src={item.productImage}
                        alt="product"
                        className="w-10 sm:w-12 h-10 sm:h-12 rounded-lg object-cover"
                      />
                    </td>

                    <td className="p-3 sm:p-4 font-medium text-gray-900">
                      {item.productName}
                    </td>

                    <td className="p-3 sm:p-4">
                      <span className="px-3 py-1 text-xs rounded-full bg-purple-100 text-purple-700">
                        {item.productCategory}
                      </span>
                    </td>

                    <td className="p-3 sm:p-4 text-gray-700">
                      {user?.fullName}
                    </td>
                    <td className="p-3 sm:p-4 text-gray-700">
                      PKR {item.productPrice}
                    </td>

                    <td className="p-3 sm:p-4 text-gray-700">
                      {item.productStock}
                    </td>

                    <td className="p-3 sm:p-4">
                      <div className="flex gap-3">
                        <i
                          className="fa-solid fa-trash-can text-red-500 p-2 border rounded-md hover:bg-red-50 transition cursor-pointer"
                          onClick={() => deleteProducts.mutate(item.id)}
                        ></i>
                      </div>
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
