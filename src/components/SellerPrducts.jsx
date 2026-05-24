import { useEffect, useState } from "react";
import { DeleteUserProducts } from "../hook/DeleteUserProducts";
import { getUserProducts } from "../hook/GetUserProducts";
import { Button } from "./Button";
import { Navbar } from "./Navbar";
import "./page.css";

export const SellerProducts = () => {
  const userId = localStorage.getItem("userId");

  const { data: showProducts = [], error, loading } = getUserProducts(userId);

  const [deleteProducts] = DeleteUserProducts(userId);

  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => {
        setPageLoading(false);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [loading]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-red-100 text-red-600 px-6 py-4 rounded-lg font-medium">
          Internet connection issue. Please try again.
        </div>
      </div>
    );
  }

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
        <a href="/dashboard">
          <p className="text-purple-600 cursor-pointer">
            <i className="fa-solid fa-arrow-left pr-2"></i>
            Back to Dashboard
          </p>
        </a>

        <h1 className="font-bold text-2xl sm:text-3xl">Products</h1>

        <p className="text-sm text-gray-600 mt-1">
          Manage your store products.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm mx-3 sm:mx-4 md:mx-6 mt-5 border border-gray-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-5 border-b border-gray-100">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900">
              Product Inventory
            </h1>

            <p className="text-sm text-gray-600 mt-1">
              Manage, update and track your store products
            </p>
          </div>

          <a href="/createproduct">
            <Button
              className="bg-purple-600 text-white font-medium rounded-lg py-2 px-5 text-sm hover:bg-purple-500 transition cursor-pointer shadow-sm"
              text="Add New Product"
            />
          </a>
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
                  Price
                </th>

                <th className="p-4 text-left text-sm font-semibold text-gray-600">
                  Stock
                </th>

                <th className="p-4 text-left text-sm font-semibold text-gray-600">
                  Status
                </th>

                <th className="p-4 text-left text-sm font-semibold text-gray-600">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {showProducts.length > 0 ? (
                showProducts.map((item) => (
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

                    <td className="p-3 sm:p-4 text-gray-700">
                      ${item.productPrice}
                    </td>

                    <td className="p-3 sm:p-4 text-gray-700">
                      {item.productStock}
                    </td>

                    <td className="p-3 sm:p-4">
                      <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700">
                        Active
                      </span>
                    </td>

                    <td className="p-3 sm:p-4">
                      <div className="flex gap-3">
                        <a href="/createproduct">
                          <i className="fa-solid fa-pen text-blue-500 p-2 border rounded-md hover:bg-blue-50 transition"></i>
                        </a>

                        <i
                          className="fa-solid fa-trash-can text-red-500 p-2 border rounded-md hover:bg-red-50 transition cursor-pointer"
                          onClick={() => deleteProducts.mutate(item.id)}
                        ></i>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-10 text-gray-500">
                    No Products Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
