import { GetUser } from "../hook/GetUser";
import { getUserBuyProducts } from "../hook/GetUserBuyProducts";
import { Button } from "./Button";

export const Navbar = () => {
  const userId = localStorage.getItem("userId");
  const { data: users } = GetUser(userId);

  const { data: createBuyProducts = [] } = getUserBuyProducts(userId);

  const currentUser = users?.find((item) => item.id === userId);

  return (
    <div className="sticky top-0 z-50 bg-white border-b border-[#e5e5e5] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-purple-500/20 hover:scale-105 transition duration-300 cursor-pointer">
            <i className="fa-solid fa-bag-shopping text-white text-xl md:text-2xl"></i>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-gray-800 cursor-pointer">
            StoreForge
          </h2>
        </div>

        <nav className="w-full lg:w-auto">
          <ul className="flex flex-wrap items-center justify-center gap-3 md:gap-5 text-sm md:text-base font-medium text-gray-600">
            {currentUser?.accountType === "Seller" && (
              <>
                <a href="/dashboard">
                  <li className="hover:text-purple-600 transition cursor-pointer">
                    Dashboard
                  </li>
                </a>

                <a href="/products">
                  <li className="hover:text-purple-600 transition cursor-pointer">
                    Products
                  </li>
                </a>

                <a href="/manageorder">
                  <li className="hover:text-purple-600 transition cursor-pointer">
                    Orders
                  </li>
                </a>
              </>
            )}

            {currentUser?.accountType === "Buyer" && (
              <>
                <a href="/">
                  <li className="hover:text-purple-600 transition cursor-pointer">
                    Home
                  </li>
                </a>

                <a href="/shop">
                  <li className="hover:text-purple-600 transition cursor-pointer">
                    Shop
                  </li>
                </a>

                <a href="/buyerorder">
                  <li className="hover:text-purple-600 transition cursor-pointer">
                    Orders
                  </li>
                </a>

                <a href="/wishlist">
                  <li>
                    <i className="fa-solid fa-heart text-red-500 p-2 rounded-full hover:bg-red-100 transition cursor-pointer"></i>
                  </li>
                </a>

                <a href="/shopping">
                  <li className="relative">
                    <i className="fa-solid fa-cart-shopping p-2 rounded-full hover:bg-gray-100 transition cursor-pointer"></i>
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                      {createBuyProducts.length}
                    </span>
                  </li>
                </a>
              </>
            )}

            {currentUser?.accountType === "Admin" && (
              <>
                <a href="/admindashboard">
                  <li className="hover:text-purple-600 transition cursor-pointer">
                    Dashboard
                  </li>
                </a>

                <a href="/adminproducts">
                  <li className="hover:text-purple-600 transition cursor-pointer">
                    Products
                  </li>
                </a>

                <a href="/adminorders">
                  <li className="hover:text-purple-600 transition cursor-pointer">
                    Orders
                  </li>
                </a>
              </>
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          {currentUser ? (
            <>
              <div className="hidden md:flex flex-col leading-4 text-right">
                <span className="font-semibold text-gray-800">
                  {currentUser?.fullName}
                </span>
                <span className="text-sm text-gray-500">
                  {currentUser?.email}
                </span>
              </div>

              <a href="/signin">
                <i className="fa-solid fa-right-from-bracket text-lg hover:text-red-500 transition cursor-pointer"></i>
              </a>
            </>
          ) : (
            <>
              <a href="/signin">
                <Button
                  className="hover:bg-gray-100 px-3 py-2 rounded-lg text-sm"
                  text="Sign in"
                />
              </a>

              <a href="/signup">
                <Button
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition text-sm"
                  text="Sign up"
                />
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
