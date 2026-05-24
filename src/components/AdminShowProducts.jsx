import { useState, useEffect } from "react";
import { GetAllProducts } from "../hook/GetAllProducts";
import { Navbar } from "./Navbar";
import "./page.css";
import { useParams } from "react-router-dom";

export const AdminShowProduct = () => {
  const { data: showProducts = [], isLoading, error } = GetAllProducts();

  const [pageLoading, setPageLoading] = useState(true);

  const { id } = useParams();

  const product = showProducts.filter(
    (item) => String(item.userId) === String(id)
  );

  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => {
        setPageLoading(false);
      }, 1200);

      return () => clearTimeout(timer);
    }
  }, [isLoading]);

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

      <section>
        <div className="mt-10 md:mt-12 ml-4 md:ml-5">
          <h1 className="font-bold text-2xl md:text-3xl">Featured Products</h1>
          <p className="text-gray-600 mt-2">Check out our most popular items</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 px-4 md:px-5 mt-5">
          {product.map((item) => (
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
                <button className="flex-1 bg-purple-500 text-white py-2 text-sm rounded-md hover:bg-purple-600 flex justify-center items-center gap-2 disabled:opacity-60">
                  <i className="fa-solid fa-cart-shopping"></i>
                  Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
