import { useParams } from "react-router-dom";
import { GetAllProducts } from "../hook/GetAllProducts";
import { getOrder } from "../hook/GetOrder";
import { Button } from "./Button";

export const OrderSuccessful = () => {
  const userId = localStorage.getItem("userId");
  const { id } = useParams();

  const { data: Products = [] } = GetAllProducts();
  const { data: Orders = [] } = getOrder(userId);

  const order = Orders.find((item) => String(item.id) === String(id));

  if (!order) {
    return <div className="text-center mt-10 text-xl">Order Not Found</div>;
  }

  const totalPrice = order.products.reduce((sum, item) => {
    const product = Products.find(
      (p) => String(p.id) === String(item.productId)
    );

    if (!product) return sum;

    return sum + Number(product.productPrice || 0) * item.quantity;
  }, 0);

  return (
    <div className="font-inherit ">
      <div className="w-full flex justify-center px-4">
        <div className="bg-white w-full max-w-md sm:max-w-lg border border-[#dcdcdc] shadow-md mt-8 rounded-lg p-5">
          <div className="flex justify-center mt-5">
            <i className="fa-solid fa-circle-check text-green-600 text-6xl sm:text-7xl"></i>
          </div>

          <p className="font-medium text-center mt-5 text-xl sm:text-2xl">
            Order Successfully Placed!
          </p>

          <p className="font-normal text-center text-gray-500 mt-2 text-sm">
            Thank you for shopping with us.
          </p>

          <p className="font-normal text-center text-gray-500 mt-1 text-sm">
            Your order has been placed successfully.
          </p>

          <div className="bg-white border mt-5 border-[#e5e5e5] rounded-lg p-6 shadow-sm">
            <div className="space-y-5">
              <div className="flex justify-between items-center border-b border-[#f1f1f1] pb-4">
                <span className="text-black text-sm">Order ID</span>
                <span className="text-black text-sm">{order.id}</span>
              </div>

              <div className="flex justify-between items-center border-b border-[#f1f1f1] pb-4">
                <span className="text-black text-sm">Date</span>
                <span className="text-black text-sm">{order.orderDate}</span>
              </div>

              <div className="flex justify-between items-center border-b border-[#f1f1f1] pb-4">
                <span className="text-black text-sm">Payment Method</span>
                <span className="text-black text-sm">UPI</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-black text-sm">Total Amount</span>
                <span className="text-black text-sm">
                  PKR {(totalPrice + (totalPrice * 5) / 100).toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white border mt-5 border-[#e5e5e5] rounded-lg p-6 shadow-sm">
            <h3 className="text-lg flex items-center gap-2">
              <i className="fa-solid fa-circle-check text-green-500"></i>
              What's Next?
            </h3>

            <p className="text-black text-sm mt-3 flex items-start gap-2">
              <i className="fa-solid fa-envelope text-green-500 mt-1"></i>
              You will receive an order confirmation email with your order
              details.
            </p>

            <p className="text-black text-sm mt-2 flex items-start gap-2">
              <i className="fa-solid fa-truck text-green-500 mt-1"></i>
              We will notify you once your order is shipped.
            </p>
          </div>

          <a href={`/orderdetails/${order.id}`}>
            <Button
              className="w-full mt-5 hover:bg-green-400 bg-green-500 border border-green-500 rounded-lg py-2 text-white font-medium"
              text=" View Order Details"
            />
          </a>

          <a href="/shop">
            <Button
              className="w-full mt-5 hover:bg-gray-100 bg-white border border-[#dcdcdc] rounded-lg py-2 text-black font-medium"
              text="Continue Shopping"
            />
          </a>
        </div>
      </div>
    </div>
  );
};
