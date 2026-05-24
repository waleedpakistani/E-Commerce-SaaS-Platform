import { useParams } from "react-router-dom";
import { Button } from "./Button";
import { Navbar } from "./Navbar";
import "./page.css";
import { GetAllProducts } from "../hook/GetAllProducts";
import { createUserWishlist } from "../hook/CreateUserWishlist";
export const ProductDetails = () => {
  const { id } = useParams();

  const { data: showProducts = [], loading: isLoading } = GetAllProducts();

  const product = showProducts.find((item) => item.id == id);

  let userId = localStorage.getItem("userId");
  const [createWishlist] = createUserWishlist(userId);

  const CreateUserWishlist = () => {
    createWishlist.mutate({
      userId,
      wishlistId: product.id,
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <i className="fa-solid fa-spinner fa-spin text-4xl text-purple-600"></i>
      </div>
    );
  }
  if (!product) {
    return (
      <h1 className="text-center mt-10 text-2xl font-bold">
        Product Not Found
      </h1>
    );
  }

  return (
    <div className="font-inherit ">
      <Navbar />

      <nav className="px-4 md:px-6 mt-6 md:mt-10 text-sm text-slate-600 mb-6 md:mb-8 flex flex-wrap gap-1">
        <a href="/" className="hover:text-slate-900">
          Home
        </a>

        <span>/</span>

        <a href="/shop" className="hover:text-slate-900">
          Products
        </a>

        <span>/</span>

        <span className="text-slate-900">Organic Cotton T-Shirt</span>
      </nav>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 px-4 md:px-6 pb-10">
        <div>
          <img
            src={product.productImage}
            className="rounded-lg h-[300px] sm:h-[400px] md:h-[500px] w-full object-cover"
          />
        </div>

        <div>
          <div className="mb-6">
            <p className="text-sm text-slate-600 mb-2">Sold by ClothHub</p>

            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              {product.productName}
            </h1>

            <div className="flex flex-wrap items-center gap-2 mb-6">
              <div className="flex items-center">
                <i className="fa-solid fa-star text-yellow-400"></i>
                <i className="fa-solid fa-star text-yellow-400"></i>
                <i className="fa-solid fa-star text-yellow-400"></i>
                <i className="fa-solid fa-star text-yellow-400"></i>
                <i className="fa-regular fa-star text-gray-300"></i>
              </div>

              <span className="text-sm text-slate-600">4.8 (234 reviews)</span>
            </div>

            <span className="text-3xl md:text-4xl font-bold text-slate-900">
              PKR{product.productPrice}
            </span>

            <p className="text-slate-700 mt-6 leading-7 text-sm md:text-base">
              {product.productDescription}
            </p>
          </div>

          <div className="bg-white border border-[#dcdcdc] rounded-xl p-4 md:p-6 mb-8 shadow-sm">
            <h3 className="font-semibold text-slate-900 mb-4 text-lg">
              Product Specifications
            </h3>

            <div className="space-y-4">
              <div className="flex justify-between gap-4 text-sm">
                <span className="text-slate-600">Fit Type</span>

                <span className="font-medium text-slate-900 text-right">
                  {product.productFitType}
                </span>
              </div>

              <div className="flex justify-between gap-4 text-sm">
                <span className="text-slate-600">Fabric Weight</span>

                <span className="font-medium text-slate-900 text-right">
                  {product.productWeight}
                </span>
              </div>

              <div className="flex justify-between gap-4 text-sm">
                <span className="text-slate-600">Material</span>

                <span className="font-medium text-slate-900 text-right">
                  {product.productMaterial}
                </span>
              </div>

              <div className="flex justify-between gap-4 text-sm">
                <span className="text-slate-600">Sizes Available</span>

                <span className="font-medium text-slate-900 text-right">
                  {product.productSize}
                </span>
              </div>

              <div className="flex justify-between gap-4 text-sm">
                <span className="text-slate-600">Colors Available</span>

                <span className="font-medium text-slate-900 text-right max-w-[180px] md:max-w-[250px]">
                  {product.productColor}
                </span>
              </div>

              <div className="flex justify-between gap-4 text-sm">
                <span className="text-slate-600">Product Warranty</span>

                <span className="font-medium text-slate-900 text-right max-w-[180px] md:max-w-[250px]">
                  {product.productWarranty}
                </span>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <p className="text-sm font-medium mb-4 text-green-500">
              {product.productStock} in stock
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <label className="text-sm font-medium text-slate-900">
                Quantity:
              </label>

              <div className="flex border border-slate-300 rounded-lg overflow-hidden">
                <Button className="px-4 py-2 hover:bg-slate-100" text="-" />

                <div className="px-6 py-2 border-l border-r border-slate-300">
                  1
                </div>

                <Button className="px-4 py-2 hover:bg-slate-100" text="+" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button
              className="flex-1 bg-purple-600 text-white py-3 rounded-md hover:bg-purple-500 flex justify-center items-center gap-2"
              icon="fa-solid fa-cart-shopping"
              text="Add to Cart"
            />
            <a href="/wishlist">
              <Button
                className="border border-slate-300 rounded-lg p-3 hover:bg-slate-100"
                icon="fa-solid fa-heart text-red-500 text-lg"
                onClick={CreateUserWishlist}
              />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
