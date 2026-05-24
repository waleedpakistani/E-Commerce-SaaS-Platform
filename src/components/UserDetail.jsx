import { createBuyerOrder } from "../hook/CreateOrder";
import { createUserOrderInfo } from "../hook/createUserInfo";
import { DeleteUserBuyProducts } from "../hook/DeleteUserBuyProducts";
import { GetAllProducts } from "../hook/GetAllProducts";
import { getUserBuyProducts } from "../hook/GetUserBuyProducts";
import { Button } from "./Button";
import { InputField } from "./InputField";
import { Navbar } from "./Navbar";
import "./page.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// UserDetail

export const UserDetail = () => {
  const [openPopup, setOpenPopup] = useState(false);
  const userId = localStorage.getItem("userId");
  const [storeUserInfo] = createUserOrderInfo(userId);
  const [deleteProducts] = DeleteUserBuyProducts(userId);
  const [createOrder] = createBuyerOrder(userId);

  const { data: showBuyProducts = [] } = getUserBuyProducts(userId);
  const { data: Products = [] } = GetAllProducts();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");

  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");

  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [country, setCountry] = useState("");

  const [fullNameError, setFullNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [contactNumberError, setContactNumberError] = useState("");

  const [addressLine1Error, setAddressLine1Error] = useState("");
  const [addressLine2Error, setAddressLine2Error] = useState("");

  const [cityError, setCityError] = useState("");
  const [stateError, setStateError] = useState("");
  const [zipCodeError, setZipCodeError] = useState("");
  const [countryError, setCountryError] = useState("");

  let date = new Date();
  const navigate = useNavigate();

  const saveUserOrderInfo = () => {
    let isValid = true;

    if (!fullName) {
      setFullNameError("Please enter your name");
      isValid = false;
    } else {
      setFullNameError("");
    }

    if (!email) {
      setEmailError("Please enter your email address");
      isValid = false;
    } else {
      setEmailError("");
    }

    if (!contactNumber) {
      setContactNumberError("Please enter your contact number");
      isValid = false;
    } else {
      setContactNumberError("");
    }

    if (!addressLine1) {
      setAddressLine1Error("Please enter your home address");
      isValid = false;
    } else {
      setAddressLine1Error("");
    }

    if (!addressLine2) {
      setAddressLine2Error("Please enter your home address");
      isValid = false;
    } else {
      setAddressLine2Error("");
    }

    if (!city) {
      setCityError("Please enter your city name");
      isValid = false;
    } else {
      setCityError("");
    }

    if (!state) {
      setStateError("Please enter your state name");
      isValid = false;
    } else {
      setStateError("");
    }

    if (!zipCode) {
      setZipCodeError("Please enter your zip code");
      isValid = false;
    } else {
      setZipCodeError("");
    }

    if (!country) {
      setCountryError("Please enter your country name");
      isValid = false;
    } else {
      setCountryError("");
    }

    if (!isValid) return;

    storeUserInfo.mutate({
      userId,
      shippingDate: date.toLocaleDateString(),
      fullName,
      email,
      contactNumber,
      addressLine1,
      addressLine2,
      city,
      state,
      zipCode,
      country,
    });

    setFullName("");
    setEmail("");
    setContactNumber("");
    setAddressLine1("");
    setAddressLine2("");
    setCity("");
    setState("");
    setZipCode("");
    setCountry("");
  };

  const totalPrice = showBuyProducts.reduce((sum, item) => {
    const product = Products.find((p) => p.id === item.productId);

    if (!product) return sum;

    return sum + parseFloat(product.productPrice) * item.quantity;
  }, 0);

  const handleBuyerOrder = async () => {
    const sellerId = showBuyProducts[0]?.sellerId;

    const orderProducts = showBuyProducts.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
    }));

    const res = await createOrder.mutateAsync({
      userId,
      sellerId,
      orderDate: date.toLocaleDateString(),
      products: orderProducts,
      totalPrice: totalPrice + (totalPrice * 5) / 100,
      status: "pending",
    });

    for (const cartItem of showBuyProducts) {
      await deleteProducts.mutateAsync(cartItem.id);
    }

    setOpenPopup(false);

    navigate(`/ordersuccessful/${res.id}`);
  };

  return (
    <div className="font-inherit ">
      {openPopup && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[100] px-4">
          <div className="bg-white w-full max-w-[430px] rounded-3xl shadow-2xl p-8 relative animate-popup">
            <button
              onClick={() => setOpenPopup(false)}
              className="absolute top-5 right-5 text-gray-500 hover:text-black transition cursor-pointer"
            >
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>

            <div className="flex justify-center">
              <div className="relative">
                <div className="w-28 h-28 rounded-full bg-green-100 flex items-center justify-center">
                  <i className="fa-solid fa-shield-halved text-green-500 text-5xl"></i>
                </div>

                <div className="absolute bottom-1 right-0 w-10 h-10 rounded-full bg-green-500 flex items-center justify-center border-4 border-white">
                  <i className="fa-solid fa-check text-white text-sm"></i>
                </div>
              </div>
            </div>

            <div className="text-center mt-7">
              <h1 className="text-3xl font-bold text-[#111]">
                Proceed to Secure Payment
              </h1>

              <p className="text-gray-500 text-[15px] leading-7 mt-4">
                You will be redirected to our secure payment gateway to complete
                your purchase.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-4">
              <Button
                onClick={handleBuyerOrder}
                className="
    w-full
    bg-green-500
    hover:bg-green-600
    text-white
    font-semibold
    py-4
    rounded-xl
    transition
    shadow-lg
    cursor-pointer
  "
                text="PROCEED TO PAYMENT"
              />

              <Button
                onClick={() => setOpenPopup(false)}
                className="text-gray-700 font-medium hover:text-black transition cursor-pointer"
                text="CANCEL"
              />
            </div>
          </div>
        </div>
      )}

      <Navbar />
      <div className="px-4 mt-10">
        <h1 className="font-bold text-3xl">Checkout</h1>
      </div>

      <div className="bg-white mt-5 border border-[#dcdcdc] shadow-sm rounded-xl w-full lg:w-[60%] mx-auto lg:ml-5 p-6">
        <h3 className="font-semibold text-lg mb-5 flex items-center gap-2">
          <i className="fa-solid fa-user text-gray-700"></i>
          Contact Information
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6">
          <div>
            <label className="text-sm font-medium text-gray-600">
              Full Name
            </label>
            <InputField
              type="text"
              placeholder="John Doe"
              className="w-full mt-2 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              error={fullNameError}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              Email Address
            </label>
            <InputField
              type="email"
              placeholder="john.doe@gmail.com"
              className="w-full mt-2 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={emailError}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              Contact Number
            </label>
            <InputField
              type="text"
              placeholder="+92 300 1234567"
              className="w-full mt-2 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={contactNumber}
              onChange={(e) => setContactNumber(e.target.value)}
              error={contactNumberError}
            />
          </div>
        </div>
      </div>

      <div className="bg-white mt-5 border border-[#dcdcdc] shadow-sm rounded-xl w-full lg:w-[60%] mx-auto lg:ml-5 p-6">
        <h3 className="font-semibold text-lg mb-5 flex items-center gap-2">
          <i className="fa-solid fa-location-dot text-gray-700"></i>
          Shipping Address
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="text-sm font-medium text-gray-600">
              Address Line 1
            </label>
            <InputField
              type="text"
              placeholder="123 Main Street"
              className="w-full mt-2 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={addressLine1}
              onChange={(e) => setAddressLine1(e.target.value)}
              error={addressLine1Error}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              Address Line 2
            </label>
            <InputField
              type="text"
              placeholder="Apartment, suite, unit, etc."
              className="w-full mt-2 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={addressLine2}
              onChange={(e) => setAddressLine2(e.target.value)}
              error={addressLine2Error}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div>
            <label className="text-sm font-medium text-gray-600 top-2 relative">
              City
            </label>
            <InputField
              type="text"
              placeholder="New York"
              className="w-full mt-3 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              error={cityError}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600 top-2 relative">
              State / Province
            </label>
            <InputField
              type="text"
              placeholder="New York"
              className="w-full mt-3 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={state}
              onChange={(e) => setState(e.target.value)}
              error={stateError}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600 top-2 relative">
              Zip Code
            </label>
            <InputField
              type="text"
              placeholder="10001"
              className="w-full mt-3 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              error={zipCodeError}
            />
          </div>
        </div>
        <label className="text-sm font-medium text-gray-600 top-2 relative">
          Country
        </label>
        <div>
          <InputField
            placeholder="Country"
            className="w-full mt-3 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            error={countryError}
          />
        </div>
        <Button
          className="w-40 bg-purple-600 mt-6 font-medium text-white py-2 rounded-xl hover:bg-purple-500 transition cursor-pointer"
          text="Save User Data"
          onClick={saveUserOrderInfo}
        />
      </div>

      <div className="bg-white mt-5 border border-[#dcdcdc] shadow-sm rounded-xl w-full lg:w-[60%] mx-auto lg:ml-5 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div>
            <i className="fa fa-truck text-3xl text-purple-600"></i>
            <h4 className="font-bold mt-2">Free Shipping</h4>
          </div>

          <div>
            <i className="fa fa-headset text-3xl text-purple-600"></i>
            <h4 className="font-bold mt-2">24/7 Support</h4>
          </div>

          <div>
            <i className="fa fa-lock text-3xl text-purple-600"></i>
            <h4 className="font-bold mt-2">Secure Payment</h4>
          </div>

          <div>
            <i className="fa fa-rotate-left text-3xl text-purple-600"></i>
            <h4 className="font-bold mt-2">Easy Returns</h4>
          </div>
        </div>
      </div>
      <div className="flex flex-col xl:flex-row gap-6 px-4 lg:px-6 mt-10">
        <div className="w-full xl:w-[65%] space-y-5"></div>
        <div className="w-full lg:w-[35%] -mt-[60%] lg:sticky lg:top-24 h-fit">
          <div className="bg-white border border-[#dcdcdc] rounded-2xl p-6 shadow-sm">
            <h3 className="font-semibold text-xl mb-5 flex items-center gap-2">
              <i className="fa-solid fa-bag-shopping"></i>
              Order Summary
            </h3>

            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">SubTotal</span>
                <span className="font-semibold">
                  PKR{totalPrice.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold">PKR0.00</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax</span>
                <span className="font-semibold">
                  PKR{((totalPrice * 5) / 100).toFixed(2)}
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

            <Button
              onClick={() => setOpenPopup(true)}
              className="w-full bg-purple-600 mt-6 text-white py-3 rounded-xl hover:bg-purple-500 transition cursor-pointer"
              text=" Continue to Payment"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
