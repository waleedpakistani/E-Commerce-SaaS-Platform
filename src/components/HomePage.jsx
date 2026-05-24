import { useState, useEffect } from "react";
import { GetAllProducts } from "../hook/GetAllProducts";
import { GetUser } from "../hook/GetUser";
import { Button } from "./Button";
import { Navbar } from "./Navbar";
import "./page.css";
import { createUserBuyProducts } from "../hook/CreateUserBuyProducts";
import { UpdateProductQuantity } from "../hook/UpdateProductQuantity";

export const HomePage = () => {
  const userId = localStorage.getItem("userId");

  const { data: showProducts = [], isLoading, error } = GetAllProducts();
  const { data: showUsers = [] } = GetUser();
  const [createBuyProducts] = createUserBuyProducts(userId);

  const seller = showUsers.filter((item) => item.accountType === "Seller");
  const buyer = showUsers.filter((item) => item.accountType === "Buyer");

  const [pageLoading, setPageLoading] = useState(true);
  const [loadingId, setLoadingId] = useState(null);

  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => {
        setPageLoading(false);
      }, 1200);

      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  const userBuyProducts = (item) => {
    setLoadingId(item.id);

    createBuyProducts.mutate(
      {
        productId: item.id,
        userId: userId,
        sellerId: item.userId,
        quantity: 1,
      },

      {
        onSuccess: () => {
          setLoadingId(null);
        },
        onError: () => {
          setLoadingId(null);
        },
      }
    );
  };

  if (isLoading || pageLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <i className="fa-solid fa-spinner fa-spin text-4xl text-purple-600"></i>
      </div>
    );
  }

  if (error) {
    return <p className="text-center mt-10">Something went wrong</p>;
  }

  return (
    <div className="font-inherit">
      <Navbar />

      <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-16 md:py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Welcome to StoreForge
          </h1>

          <p className="text-base md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Discover millions of products from trusted sellers. Shop, compare,
            and save on everything you need.
          </p>

          <a href="/shop">
            <Button
              className="bg-white text-purple-600 hover:bg-blue-50 font-semibold px-6 md:px-8 py-2 rounded-lg text-base md:text-lg"
              text="Start Shopping"
            />
          </a>
        </div>
      </section>

      <section>
        <div className="mt-10 md:mt-12 ml-4 md:ml-5">
          <h1 className="font-bold text-2xl md:text-3xl">Featured Products</h1>
          <p className="text-gray-600 mt-2">Check out our most popular items</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 px-4 md:px-5 mt-5">
          {showProducts.map((item) => (
            <div
              className="bg-white rounded-xl border border-[#dcdcdc] shadow-md p-5 hover:shadow-xl transition"
              key={item.id}
            >
              <img
                src={item.productImage}
                className="h-60 w-full object-cover rounded-lg"
              />

              <div className="mt-4 text-xs text-gray-600 font-medium">
                {item.productCategory}
              </div>

              <h3 className="mt-1 text-xl font-bold">{item.productName}</h3>
              <div className="flex gap-1 mt-2">
                <i className="fa-solid fa-star text-yellow-400"></i>
                <i className="fa-solid fa-star text-yellow-400"></i>
                <i className="fa-solid fa-star text-yellow-400"></i>
                <i className="fa-solid fa-star text-yellow-400"></i>
                <i className="fa-regular fa-star text-gray-300"></i>
              </div>

              <p className="text-2xl font-semibold mt-2">
                PKR {item.productPrice}
              </p>

              <p className="text-gray-500 text-xs mt-1">
                {item.productStock} in stock
              </p>

              <div className="mt-4 flex gap-3">
                <a
                  href={`/viewdetails/${item.id}`}
                  className="flex-1 border border-[#dcdcdc] py-2 text-sm rounded-md hover:bg-gray-100 text-center"
                >
                  View Details
                </a>

                <button
                  onClick={() => userBuyProducts(item)}
                  disabled={loadingId === item.id}
                  className="flex-1 bg-purple-500 text-white py-2 text-sm rounded-md hover:bg-purple-600 flex justify-center items-center gap-2 disabled:opacity-60"
                >
                  {loadingId === item.id ? (
                    <>
                      <i className="fa-solid fa-spinner fa-spin"></i>
                      Adding...
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-cart-shopping"></i>
                      Add
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-10 flex justify-center">
        <a href="/shop">
          <Button
            className="border border-[#dcdcdc] px-8 py-2 rounded-md hover:bg-gray-100"
            text="View All Products"
          />
        </a>
      </div>

      <section className="border-t border-slate-200 mt-12 py-12 px-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 text-center gap-8">
          <div>
            <div className="text-4xl font-bold text-purple-600">
              {showProducts.length}
            </div>
            <p>Products</p>
          </div>

          <div>
            <div className="text-4xl font-bold text-purple-600">
              {seller.length}
            </div>
            <p>Sellers</p>
          </div>

          <div>
            <div className="text-4xl font-bold text-purple-600">
              {buyer.length}
            </div>
            <p>Happy Users</p>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-400 py-6 text-center">
        © 2026 StoreForge. All rights reserved
      </footer>
    </div>
  );
};
