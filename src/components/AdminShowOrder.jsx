import { Button } from "./Button";
import { Navbar } from "./Navbar";
import "./page.css";
import { GetAllProducts } from "../hook/GetAllProducts";
import { GetUser } from "../hook/GetUser";
import { useParams } from "react-router-dom";
import { GetAllOrder } from "../hook/getAdminOrder";
import { GetAllUserInfo } from "../hook/getAllUserInfo";

export const AdminShowOrder = () => {
  const userId = localStorage.getItem("userId");

  const { data: Products = [] } = GetAllProducts();
  const { data: saveUsers = [] } = GetUser(userId);
  const { data: Order = [] } = GetAllOrder();
  const { data: userInfo = [] } = GetAllUserInfo();

  const { id } = useParams();

  const order = Order.find((item) => String(item.id) === String(id));

  const currentUser = saveUsers.find(
    (item) => String(item.id) === String(order?.userId)
  );

  const shippingInfo = userInfo.find(
    (info) => String(info.userId) === String(order?.userId)
  );

  if (!order || !order.products) {
    return (
      <div>
        <Navbar />
        <h1 className="text-center text-3xl mt-20">Order Not Found</h1>
      </div>
    );
  }

  const totalPrice = (order.products || []).reduce((sum, item) => {
    const product = Products.find(
      (p) => String(p.id) === String(item.productId)
    );

    if (!product) return sum;

    return sum + Number(product.productPrice || 0) * item.quantity;
  }, 0);

  return (
    <div className="min-h-screen text-black">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 xl:grid-cols-3 gap-7">
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-white border border-[#dcdcdc] rounded-3xl p-6 md:p-8 shadow-[0_5px_30px_rgba(0,0,0,0.03)]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div>
                <p className="text-sm font-medium text-purple-600 mb-2">
                  ORDER DETAILS
                </p>

                <h1 className="text-3xl md:text-4xl font-bold">
                  Order {order.id}
                </h1>

                <p className="text-gray-500 mt-3 text-sm leading-7">
                  Thank you for shopping with StoreForge. Your order has been
                  successfully delivered.
                </p>
              </div>

              <div className="bg-green-50 border border-green-200 px-5 py-4 rounded-2xl">
                <p className="text-sm text-gray-500 mb-1">Status</p>

                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-green-500 rounded-full"></span>

                  <h3 className="font-semibold text-green-700">
                    {order.status}
                  </h3>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              <div className="border border-[#dcdcdc] rounded-2xl p-5 bg-[#fafafa]">
                <p className="text-sm text-gray-500">Order Date</p>

                <h3 className="font-semibold text-lg">{order.orderDate}</h3>
              </div>

              <div className="border border-[#dcdcdc] rounded-2xl p-5 bg-[#fafafa]">
                <p className="text-sm text-gray-500">Payment</p>

                <h3 className="font-semibold text-lg">Credit Card</h3>
              </div>

              <div className="border border-[#dcdcdc] rounded-2xl p-5 bg-[#fafafa]">
                <p className="text-sm text-gray-500">Total Amount</p>

                <h3 className="font-semibold text-lg text-purple-600">
                  PKR {totalPrice.toFixed(2)}
                </h3>
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#dcdcdc] rounded-3xl p-6 shadow-[0_5px_30px_rgba(0,0,0,0.03)]">
            <h3 className="text-2xl font-bold mb-6">Ordered Products</h3>

            {order.products.map((item) => {
              const product = Products.find(
                (p) => String(p.id) === String(item.productId)
              );

              if (!product) return null;

              return (
                <div
                  className="border border-[#dcdcdc] mt-3 rounded-3xl p-5 hover:shadow-xl transition"
                  key={item.productId}
                >
                  <div className="flex flex-col sm:flex-row gap-5">
                    <img
                      src={product.productImage || "/placeholder.png"}
                      className="rounded-lg w-full sm:w-28 h-52 sm:h-28 object-cover"
                      alt={product.productName}
                    />

                    <div className="flex-1">
                      <div className="flex justify-between gap-4">
                        <div>
                          <h2 className="text-xl font-bold">
                            {product.productName}
                          </h2>

                          <p className="text-gray-500 mt-2 text-sm">
                            {product.productDescription}
                          </p>

                          <div className="flex gap-3 mt-4">
                            <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                              Qty: {item.quantity}
                            </span>
                          </div>
                        </div>

                        <div className="text-right">
                          <h2 className="text-2xl font-bold">
                            PKR{Number(product.productPrice).toFixed(2)}
                          </h2>

                          <p className="text-green-600 text-sm mt-2">
                            In Stock
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {shippingInfo && (
            <div className="bg-white border border-[#dcdcdc] rounded-3xl p-6">
              <h3 className="text-2xl font-bold mb-6">Shipping Address</h3>

              <div className="border border-[#dcdcdc] rounded-2xl p-5 bg-[#fafafa]">
                <h4 className="font-semibold text-lg">
                  {currentUser?.fullName}
                </h4>

                <p className="text-gray-700 leading-7">
                  {shippingInfo.addressLine1}
                  <br />
                  {shippingInfo.city}, {shippingInfo.zipCode}
                  <br />
                  {shippingInfo.state}
                  <br />
                  {shippingInfo.country}
                </p>
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="sticky top-24 bg-white border border-[#dcdcdc] rounded-3xl p-6">
            <h3 className="text-2xl font-bold mb-6">Payment Summary</h3>

            <div className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>

                <span>PKR {totalPrice.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>

                <span>PKR 0.00</span>
              </div>

              <div className="flex justify-between">
                <span>Tax</span>

                <span>PKR {((totalPrice * 5) / 100).toFixed(2)}</span>
              </div>

              <div className="border-t pt-4 flex justify-between font-bold text-lg">
                <span>Total</span>

                <span className="text-purple-600">
                  PKR {(totalPrice + (totalPrice * 5) / 100).toFixed(2)}
                </span>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <Button
                className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white py-3 rounded-2xl"
                text="Download Invoice"
              />

              <Button
                className="w-full border border-[#dcdcdc] py-3 rounded-2xl"
                text="Track Order"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
