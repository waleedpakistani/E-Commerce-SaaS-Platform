import { GetAllProducts } from "../hook/GetAllProducts";
import { getUserWishlist } from "../hook/GetUserWishlist";
import { Button } from "./Button";
import { Navbar } from "./Navbar";
import "./page.css";

export const WishListPage = () => {
  const userId = localStorage.getItem("userId");

  const { data: showWishlist = [] } = getUserWishlist(userId);
  const { data: Products = [] } = GetAllProducts();

  return (
    <div className="font-inherit">
      <Navbar />

      <div className="ml-5 mt-10">
        <a href="/shop">
          <p className="text-md text-purple-600 cursor-pointer">
            <i className="fa fa-arrow-left pr-1.5"></i> Back to Products
          </p>
        </a>

        <h1 className="mt-5 text-4xl font-bold">My WishList</h1>

        <p className="text-md mt-2 text-gray-600">
          {showWishlist.length} items saved
        </p>
      </div>

      {/* ✅ EMPTY STATE OUTSIDE GRID */}
      {showWishlist.length === 0 ? (
        <div className="w-full min-h-[60vh] px-5 flex items-center justify-center">
          <div className="w-full bg-white border border-[#dcdcdc] rounded-xl p-8 sm:p-12 text-center shadow-sm">
            <div className="text-5xl sm:text-6xl mb-4">🤍</div>

            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
              Your wishlist is empty
            </h2>

            <p className="text-gray-500 mt-2 text-sm sm:text-base">
              Save your favorite products here for later.
            </p>

            <button
              onClick={() => (window.location.href = "/shop")}
              className="mt-6 px-6 py-2 border border-[#dcdcdc] bg-white text-black rounded-lg hover:bg-gray-200 transition"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      ) : (
        /* ✅ GRID ONLY WHEN ITEMS EXIST */
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
          {showWishlist.map((item) => {
            const wishlistProduct = Products.find(
              (p) => p.id === item.wishlistId
            );

            if (!wishlistProduct) return null;

            return (
              <div
                className="relative bg-white rounded-xl border border-[#dcdcdc] shadow-md p-5 hover:shadow-xl transition w-full"
                key={item.id}
              >
                <img
                  src={wishlistProduct.productImage}
                  className="h-60 w-full object-cover rounded-lg"
                />

                <div className="absolute top-8 right-8 bg-white px-3 py-1 rounded-full">
                  <i className="fa-solid fa-heart text-red-500 text-lg"></i>
                </div>

                <div className="mt-4 text-xs text-gray-600 font-medium">
                  {wishlistProduct.productCategory}
                </div>

                <h3 className="mt-1 text-xl font-bold hover:text-purple-500">
                  {wishlistProduct.productName}
                </h3>

                <p className="text-2xl font-semibold mt-2">
                  PKR {wishlistProduct.productPrice}
                </p>

                <Button
                  className="w-full mt-4 bg-purple-500 text-white py-2 text-sm rounded-md hover:bg-purple-600 flex justify-center items-center gap-2"
                  text="Add to Cart"
                  icon="fa-solid fa-cart-shopping"
                />
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
};
