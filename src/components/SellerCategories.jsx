import { useState, useEffect } from "react";
import { createUserCategories } from "../hook/CreateUserCategories";
import { DeleteUserCategories } from "../hook/DeleteUserCategories";
import { getUserCategory } from "../hook/GetUserCategories";
import { Button } from "./Button";
import { InputField } from "./InputField";
import { Navbar } from "./Navbar";
import "./page.css";

export const SellerCategories = ({
  categories,
  setCategories,
  categoriesError,
  setCategoriesError,
}) => {
  const userId = localStorage.getItem("userId");

  const [saveCategories] = createUserCategories(userId);
  const [deleteCategories] = DeleteUserCategories(userId);

  const {
    data: storeCategories = [],
    error,
    isLoading,
  } = getUserCategory(userId);

  const [pageLoading, setPageLoading] = useState(true);
  const [btnLoading, setBtnLoading] = useState(false);

  const date = new Date();

  useEffect(() => {
    if (!isLoading) {
      setPageLoading(false);
    }
  }, [isLoading]);

  const createCategories = () => {
    let isValid = true;

    if (!categories) {
      setCategoriesError("Please create your category");
      isValid = false;
    } else {
      setCategoriesError("");
    }

    if (!isValid) return;

    setBtnLoading(true);

    saveCategories.mutate(
      {
        date: date.toLocaleString(),
        userId,
        categories,
      },
      {
        onSuccess: () => {
          setCategories("");
          setBtnLoading(false);
        },
        onError: () => {
          setBtnLoading(false);
        },
      }
    );
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500 font-semibold">Error loading categories</p>
      </div>
    );
  }

  if (isLoading || pageLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <i className="fa-solid fa-spinner fa-spin text-4xl text-purple-600"></i>

          <p className="mt-4 text-lg font-semibold text-gray-700">
            Loading Categories...
          </p>

          <p className="text-sm text-gray-500 mt-1">Please wait a moment</p>
        </div>
      </div>
    );
  }


 

  return (
    <div className="font-inherit">
      <Navbar />

      <div className="ml-5 mt-6">
        <h1 className="font-bold text-3xl text-black">Categories</h1>

        <p className="text-gray-600 text-md font-normal mt-2">
          <a href="/dashboard">
            <span className="text-black">Dashboard</span>
          </a>{" "}
          / Categories
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm mx-3 sm:mx-4 md:mx-6 mt-5 border border-gray-200 overflow-x-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 px-5 pt-5">
          <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-5 mt-4">
          <div className="relative w-full sm:w-[380px]">
            <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>

            <InputField
              type="text"
              placeholder="Search categories..."
              className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400"
              value={categories}
              onChange={(e) => setCategories(e.target.value)}
              error={categoriesError}
            />
          </div>

          <Button
            className="bg-purple-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-purple-700 transition whitespace-nowrap disabled:opacity-50"
            text={
              btnLoading ? (
                <>
                  <i className="fa-solid fa-spinner fa-spin pr-2"></i>
                  Creating...
                </>
              ) : (
                "Create Category"
              )
            }
            onClick={createCategories}
            disabled={btnLoading}
          />
        </div>

        <div className="mt-5">
          <table className="w-full min-w-[700px]">
            <thead className="bg-gray-50 border-y border-gray-200">
              <tr>
                <th className="p-4 text-left text-sm font-semibold text-gray-600">
                  #
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-600">
                  Category Name
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-600">
                  Created At
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-600">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {storeCategories.length > 0 ? (
                storeCategories.map((item, index) => (
                  <tr
                    className="border-b border-gray-100 hover:bg-gray-50 transition"
                    key={item.id}
                  >
                    <td className="p-4 font-medium text-gray-800">
                      {index + 1}
                    </td>

                    <td className="p-4 font-medium text-gray-900">
                      <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm">
                        {item.categories}
                      </span>
                    </td>

                    <td className="p-4 text-gray-600 text-sm">{item.date}</td>

                    <td className="p-4">
                      <button
                        className="text-red-600 hover:bg-red-50 p-2 rounded-md transition"
                        onClick={() => deleteCategories.mutate(item.id)}
                      >
                        <i className="fa-solid fa-trash-can"></i>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center py-10 text-gray-500">
                    No Categories Found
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
