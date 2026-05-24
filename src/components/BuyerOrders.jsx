import { GetAllProducts } from "../hook/GetAllProducts";
import { getOrder } from "../hook/GetOrder";
import { Button } from "./Button";
import { Navbar } from "./Navbar";
import "./page.css";

export const BuyerOrders = () => {
  const userId = localStorage.getItem("userId");

  const { data: Products = [] } = GetAllProducts();
  const { data: Order = [] } = getOrder(userId);

  return (
    <div className="font-inherit">
      <Navbar />

      <div className="ml-5 mr-5 mt-10">
        <h1 className="mt-5 text-4xl font-bold">My Orders</h1>

        <p className="text-md mt-2 text-gray-600">View and track your orders</p>
      </div>

      <section className="mx-5 mt-5 space-y-4">
        {Order.length === 0 ? (
          <div className="w-full min-h-[60vh] px-5 flex items-center justify-center">
            <div className="w-full -mt-10 bg-white border border-[#dcdcdc] rounded-xl p-6 sm:p-10 text-center shadow-sm">
              <div className="flex justify-center mb-4">
                <div className="text-5xl sm:text-6xl">🛒</div>
              </div>

              <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
                Your order is empty
              </h2>

              <p className="text-gray-500 mt-2 text-sm sm:text-base">
                You haven’t placed any orders yet.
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
          <>
            {Order.map((item) => {
              const totalPrice = item.products.reduce((sum, productItem) => {
                const product = Products.find(
                  (p) => String(p.id) === String(productItem.productId)
                );

                if (!product) return sum;

                return (
                  sum + Number(product.productPrice || 0) * productItem.quantity
                );
              }, 0);

              return (
                <div
                  className="bg-green-50 w-full p-5 border border-green-200 shadow-sm rounded-lg h-auto"
                  key={item.id}
                >
                  <div className="hidden md:grid grid-cols-4 text-sm text-gray-500">
                    <p>Order ID</p>
                    <p>Store</p>
                    <p>Order Date</p>
                    <p>Total</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-1 text-base text-black font-medium">
                    <div>
                      <p>{item.id}</p>

                      <p className="inline-flex mt-1 rounded-md px-2 text-sm text-green-800 border border-green-700">
                        {item.status}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm md:hidden text-gray-500">Store</p>

                      <p>ClothHub</p>

                      <p className="text-sm text-gray-600 mt-1">
                        {item.products.length} Item
                      </p>
                    </div>

                    <div>
                      <p className="text-sm md:hidden text-gray-500">
                        Order Date
                      </p>

                      <p>{item.orderDate}</p>

                      <p className="flex items-center gap-1 text-sm text-gray-600 mt-1">
                        <i className="fa-solid fa-location-dot"></i>
                        {item.addressLine1}
                      </p>
                    </div>

                    <div className="flex flex-col md:items-start">
                      <p className="text-2xl">PKR {totalPrice.toFixed(2)}</p>

                      <a href={`/orderdetails/${item.id}`}>
                        <Button
                          className="mt-2 bg-white border border-slate-200 px-4 py-1.5 rounded-lg hover:bg-gray-200 w-fit"
                          text="View Details"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </>
        )}
      </section>
    </div>
  );
};
