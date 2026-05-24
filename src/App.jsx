import { HomePage } from "./components/HomePage";
import { ShopPage } from "./components/Shop";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { WishListPage } from "./components/WishlistPage";
import { BuyerOrders } from "./components/BuyerOrders";
import { ProductDetails } from "./components/ProductDetails";
import { Signup } from "./components/Signup";
import { Signin } from "./components/Signin";
import { ShoppingPage } from "./components/ShoppingPage";
import { UserDetail } from "./components/UserDetail";
import { OrderSuccessful } from "./components/OrderSuccessfull";
import { OrderDetails } from "./components/OrderDetail";
import { SellerProducts } from "./components/SellerPrducts";
import { CreateProduct } from "./components/CreateProduct";
import { ManageOrder } from "./components/MangeOrder";
import { SellerDashboard } from "./components/SellerDashboard";
import { SellerCategories } from "./components/SellerCategories";
import { ManageCustomer } from "./components/ManageCustomer";
import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AdminDashboard } from "./components/AdminDashboard";
import { AdminProducts } from "./components/AdminProducts";
import { AdminOrder } from "./components/AdminOrder";
import { AdminCustomer } from "./components/AdminCustomer";
import { AdminViewOrder } from "./components/AdminViewOrder";
import { AdminShowProduct } from "./components/AdminShowProducts";
import { AdminShowOrder } from "./components/AdminShowOrder";

function App() {
  //USER STATES

  const [fullName, setFullName] = useState("");
  const [fullNameError, setFullNameError] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [accountType, setAccountType] = useState("");
  const [accountTypeError, setAccountTypeError] = useState("");

  // USER CATEGORIES

  const [categories, setCategories] = useState("");
  const [categoriesError, setCategoriesError] = useState("");

  // USER PRODUCTS

  const [productName, setProductName] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productCategory, setProductCategory] = useState("");
  const [productBrand, setProductBrand] = useState("");
  const [productStock, setProductStock] = useState("");
  const [productImage, setProductImage] = useState("");
  const [productMaterial, setProductMaterial] = useState("");
  const [productSize, setProductSize] = useState("");
  const [productWeight, setProductWeight] = useState("");
  const [productColor, setProductColor] = useState("");
  const [productWarranty, setProductWarranty] = useState("");
  const [productFitType, setProductFitType] = useState("");

  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/wishlist" element={<WishListPage />} />
          <Route path="/buyerorder" element={<BuyerOrders />} />
          <Route path="/viewdetails/:id" element={<ProductDetails />} />
          <Route
            path="/signup"
            element={
              <Signup
                fullName={fullName}
                setFullName={setFullName}
                fullNameError={fullNameError}
                setFullNameError={setFullNameError}
                email={email}
                setEmail={setEmail}
                emailError={emailError}
                setEmailError={setEmailError}
                password={password}
                setPassword={setPassword}
                passwordError={passwordError}
                setPasswordError={setPasswordError}
                confirmPassword={confirmPassword}
                setConfirmPassword={setConfirmPassword}
                confirmPasswordError={confirmPasswordError}
                setConfirmPasswordError={setConfirmPasswordError}
                accountType={accountType}
                setAccountType={setAccountType}
                accountTypeError={accountTypeError}
                setAccountTypeError={setAccountTypeError}
              />
            }
          />
          <Route
            path="/signin"
            element={
              <Signin
                email={email}
                setEmail={setEmail}
                emailError={emailError}
                setEmailError={setEmailError}
                password={password}
                setPassword={setPassword}
                passwordError={passwordError}
                setPasswordError={setPasswordError}
                accountType={accountType}
                setAccountType={setAccountType}
                accountTypeError={accountTypeError}
                setAccountTypeError={setAccountTypeError}
              />
            }
          />
          <Route path="/shopping" element={<ShoppingPage />} />
          <Route path="/userdetail" element={<UserDetail />} />
          <Route path="/ordersuccessful/:id" element={<OrderSuccessful />} />
          <Route path="/orderdetails/:id" element={<OrderDetails />} />
          <Route
            path="/products"
            element={
              <SellerProducts
                productName={productName}
                setProductName={setProductName}
                productDescription={productDescription}
                setProductDescription={setProductDescription}
                productCategory={productCategory}
                setProductCategory={setProductCategory}
                productPrice={productPrice}
                setProductPrice={setProductPrice}
                productBrand={productBrand}
                setProductBrand={setProductBrand}
                productStock={productStock}
                setProductStock={setProductStock}
                productImage={productImage}
                setProductImage={setProductImage}
              />
            }
          />
          <Route
            path="/createproduct"
            element={
              <CreateProduct
                productName={productName}
                setProductName={setProductName}
                productDescription={productDescription}
                setProductDescription={setProductDescription}
                productCategory={productCategory}
                setProductCategory={setProductCategory}
                productPrice={productPrice}
                setProductPrice={setProductPrice}
                productBrand={productBrand}
                setProductBrand={setProductBrand}
                productStock={productStock}
                setProductStock={setProductStock}
                productImage={productImage}
                setProductImage={setProductImage}
                productMaterial={productMaterial}
                setProductMaterial={setProductMaterial}
                productSize={productSize}
                setProductSize={setProductSize}
                productWeight={productWeight}
                setProductWeight={setProductWeight}
                productColor={productColor}
                setProductColor={setProductColor}
                productWarranty={productWarranty}
                setProductWarranty={setProductWarranty}
                productFitType={productFitType}
                setProductFitType={setProductFitType}
              />
            }
          />
          <Route path="/manageorder" element={<ManageOrder />} />
          <Route path="/dashboard" element={<SellerDashboard />} />
          <Route
            path="/categories"
            element={
              <SellerCategories
                categories={categories}
                setCategories={setCategories}
                categoriesError={categoriesError}
                setCategoriesError={setCategoriesError}
              />
            }
          />
          <Route path="/managecustomer" element={<ManageCustomer />} />
          <Route path="/admindashboard" element={<AdminDashboard />} />
          <Route path="/adminproducts" element={<AdminProducts />} />
          <Route path="/adminorders" element={<AdminOrder />} />
          <Route path="/admincustomer" element={<AdminCustomer />} />
          <Route path="/adminvieworder" element={<AdminViewOrder />} />
          <Route path="/adminshowproduct/:id" element={<AdminShowProduct />} />
          <Route path="/adminshoworder/:id" element={<AdminShowOrder />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
