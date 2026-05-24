import { useState, useEffect } from "react";
import { GetAllProducts } from "../hook/GetAllProducts";
import { InputField } from "./InputField";
import { Navbar } from "./Navbar";
import "./page.css";
import { InputSwapProduct } from "./InputSwapProduct";
import { createUserBuyProducts } from "../hook/CreateUserBuyProducts";

export const ShopPage = () => {
  const { data: Products = [], isLoading, error } = GetAllProducts();

  const [searchProducts, setSearchProducts] = useState("");
  const [sortProduct, setSortProduct] = useState("No sorting");

  const [loadingId, setLoadingId] = useState(null);
  const [pageLoading, setPageLoading] = useState(true);

  const userId = localStorage.getItem("userId");
  const [createBuyProducts] = createUserBuyProducts(userId);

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
      },
      {
        onSuccess: () => setLoadingId(null),
        onError: () => setLoadingId(null),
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

  const filterProducts = Products.filter((item) =>
    item.productName.toLowerCase().includes(searchProducts.toLowerCase())
  );

  let sortingProducts = [...filterProducts];

  if (sortProduct === "Price: Low to High") {
    sortingProducts.sort((a, b) => a.productPrice - b.productPrice);
  } else if (sortProduct === "Top Rated") {
    sortingProducts.sort((a, b) => b.productStock - a.productStock);
  } else if (sortProduct === "Newest") {
    sortingProducts.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  return (
    <div className="font-inherit">
      <Navbar />

      <div className="mt-10 ml-5">
        <h1 className="font-bold text-4xl">Shop Products</h1>
        <p className="text-gray-600 mt-3">Browse our complete collection</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 p-5">
        <section className="w-full lg:w-80">
          <div className="bg-white rounded-lg border border-[#dcdcdc] shadow-md p-5">
            <label className="font-medium text-sm">Search</label>

            <div className="relative w-full mt-2">
              <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"></i>

              <InputField
                type="text"
                placeholder="Search Products..."
                className="w-full border border-gray-300 rounded-lg py-2 pl-10 pr-4 outline-none focus:ring-2 focus:ring-blue-500"
                value={searchProducts}
                onChange={(e) => setSearchProducts(e.target.value)}
              />
            </div>

            <div className="mt-5">
              <label className="text-sm font-medium">Sort By</label>

              <InputSwapProduct
                className="w-full mt-2 px-4 py-2 border border-slate-300 rounded-lg"
                value={sortProduct}
                onChange={(e) => setSortProduct(e.target.value)}
              />
            </div>
          </div>
        </section>

        <section className="flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {sortingProducts.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-[#dcdcdc] shadow-md p-5 hover:shadow-xl transition"
              >
                <img
                  src={item.productImage}
                  className="h-60 w-full object-cover rounded-lg"
                />

                <div className="mt-4 text-xs text-gray-600 font-medium">
                  {item.productCategory}
                </div>

                <h3 className="mt-1 text-xl font-bold">{item.productName}</h3>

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
      </div>
    </div>
  );
};
