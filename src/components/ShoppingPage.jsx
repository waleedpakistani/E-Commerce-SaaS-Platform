import { useState } from "react";
import { DeleteUserBuyProducts } from "../hook/DeleteUserBuyProducts";
import { GetAllProducts } from "../hook/GetAllProducts";
import { getUserBuyProducts } from "../hook/GetUserBuyProducts";
import { Button } from "./Button";
import { Navbar } from "./Navbar";
import "./page.css";
import { UpdateProductQuantity } from "../hook/UpdateProductQuantity";

export const ShoppingPage = () => {
  const userId = localStorage.getItem("userId");

  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [shoppingLoading, setShoppingLoading] = useState(false);

  const [quantity] = UpdateProductQuantity(userId);

  const {
    data: showBuyProducts = [],
    error,
    isLoading,
  } = getUserBuyProducts(userId);

  const { data: Products = [] } = GetAllProducts();

  const [deleteBuyProducts] = DeleteUserBuyProducts(userId);

  if (error) {
    return <p>Error</p>;
  }

  if (isLoading) {
    return <p>Loading</p>;
  }

  const totalPrice = showBuyProducts.reduce((sum, item) => {
    const product = Products.find((p) => p.id === item.productId);

    if (!product) return sum;

    return sum + parseFloat(product.productPrice) * item.quantity;
  }, 0);

  const handleClearCart = () => {
    showBuyProducts.forEach((item) => deleteBuyProducts.mutate(item.id));
  };

  return (
    <div className="font-inherit ">
      <Navbar />

      <section className="px-3 sm:px-5 mt-6 sm:mt-10">
        <div className="flex flex-col xl:flex-row gap-6 items-start">
          <div className="w-full xl:w-[70%]">
            <div className="bg-white rounded-2xl border border-[#e5e7eb] p-4 sm:p-6 shadow-sm">
              <h1 className="text-2xl font-bold text-slate-800">
                Shopping Cart ({showBuyProducts.length})
              </h1>

              {showBuyProducts.map((item) => {
                const product = Products.find((p) => p.id === item.productId);

                if (!product) return null;

                return (
                  <div
                    className="bg-white mt-5 rounded-2xl border border-[#e5e7eb] p-4 sm:p-5 shadow-sm hover:shadow-md transition"
                    key={item.id}
                  >
                    <div className="flex flex-col sm:flex-row gap-5">
                      <div className="bg-slate-100 p-3 rounded-xl">
                        <img
                          src={product.productImage}
                          className="rounded-lg w-full sm:w-28 h-52 sm:h-28 object-cover"
                        />
                      </div>

                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
                          <div>
                            <h3 className="font-bold text-lg text-slate-800">
                              {product.productName}
                            </h3>

                            <p className="mt-1 text-gray-600 text-sm">
                              {product.productDescription}
                            </p>

                            <p className="mt-2 text-green-600 font-semibold text-sm">
                              {product.productStock}
                            </p>
                          </div>

                          <p className="font-bold text-xl text-slate-800 ml-auto text-right">
                            PKR{product.productPrice}
                          </p>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-3 mt-5 flex-wrap">
                          <div className="flex border border-slate-300 rounded-lg overflow-hidden bg-white">
                            <Button
                              className="w-10 h-10 flex items-center justify-center hover:bg-slate-100 transition"
                              text="-"
                              onClick={() =>
                                quantity.mutate({
                                  cartId: item.id,
                                  quantity: item.quantity - 1,
                                })
                              }
                            />

                            <div className="w-12 h-10 flex items-center justify-center border-l border-r border-slate-300">
                              {item.quantity || 1}
                            </div>

                            <Button
                              className="w-10 h-10 flex items-center justify-center hover:bg-slate-100 transition"
                              text="+"
                              onClick={() =>
                                quantity.mutate({
                                  cartId: item.id,
                                  quantity: item.quantity + 1,
                                })
                              }
                            />
                          </div>

                          <Button
                            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-red-50 text-red-500 transition"
                            icon="fa fa-trash-can"
                            onClick={() => deleteBuyProducts.mutate(item.id)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              className="mt-7 text-black bg-transparent border border-[#dcdcdc] px-6 py-2 rounded-lg text-sm font-bold cursor-pointer hover:bg-gray-200"
              onClick={handleClearCart}
            >
              Clear Cart
            </button>
          </div>

          <div className="w-full xl:w-[30%] xl:sticky xl:top-24 self-start">
            <div className="bg-white border border-[#dcdcdc] rounded-2xl p-5 sm:p-6 shadow-sm">
              <h3 className="font-semibold text-slate-900 mb-5 text-xl">
                Order Summary
              </h3>

              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">SubTotal</span>

                  <span className="font-semibold">
                    PKR {totalPrice.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Shipping</span>

                  <span className="font-semibold">PKR 0.00</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Tax</span>

                  <span className="font-semibold">
                    PKR {((totalPrice * 5) / 100).toFixed(2)}
                  </span>
                </div>

                <hr />

                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>

                  <span>
                    PKR {(totalPrice + (totalPrice * 5) / 100).toFixed(2)}
                  </span>
                </div>
              </div>

              <a href="/userdetail" onClick={() => setCheckoutLoading(true)}>
                <Button
                  className="w-full bg-purple-600 mt-6 text-white py-3 rounded-xl hover:bg-purple-500 transition text-sm sm:text-base"
                  text={checkoutLoading ? "Loading..." : "CheckOut"}
                  disabled={checkoutLoading}
                />
              </a>

              <a href="/shop" onClick={() => setShoppingLoading(true)}>
                <Button
                  className="w-full bg-white mt-3 text-black py-3 rounded-xl border border-[#dcdcdc] hover:bg-gray-100 transition text-sm sm:text-base"
                  text={shoppingLoading ? "Loading..." : "Continue Shopping"}
                  disabled={shoppingLoading}
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
