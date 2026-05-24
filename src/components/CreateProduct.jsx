import { useState } from "react";
import { createUserProducts } from "../hook/createUserProducts";
import { Button } from "./Button";
import { InputCategory } from "./InputCategory";
import { InputField } from "./InputField";
import { Navbar } from "./Navbar";
import "./page.css";

export const CreateProduct = ({
  productName,
  setProductName,
  productDescription,
  setProductDescription,
  productPrice,
  setProductPrice,
  productCategory,
  setProductCategory,
  productBrand,
  setProductBrand,
  productStock,
  setProductStock,
  productImage,
  setProductImage,
  productMaterial,
  setProductMaterial,
  productSize,
  setProductSize,
  productWeight,
  setProductWeight,
  productColor,
  setProductColor,
  productWarranty,
  setProductWarranty,
  productFitType,
  setProductFitType,
}) => {
  let userId = localStorage.getItem("userId");

  const [createProducts] = createUserProducts(userId);

  const [loading, setLoading] = useState(false);

  const date = new Date();

  const productsCreate = () => {
    if (
      !productName ||
      !productDescription ||
      !productPrice ||
      !productCategory ||
      !productBrand ||
      !productStock ||
      !productMaterial ||
      !productColor ||
      !productSize ||
      !productWarranty ||
      !productFitType ||
      !productWeight ||
      !productImage
    ) {
      alert("Please fill out all fields");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      createProducts.mutate(
        {
          userId,
          productName,
          date: date.toLocaleString(),
          productDescription,
          productPrice,
          productCategory,
          productBrand,
          productStock,
          productImage,
        },
        {
          onSuccess: () => {
            setProductName("");
            setProductDescription("");
            setProductPrice("");
            setProductCategory("");
            setProductBrand("");
            setProductStock("");
            setProductImage("");

            setLoading(false);
          },

          onError: () => {
            setLoading(false);
            alert("Something went wrong");
          },
        }
      );
    }, 1500);
  };

  return (
    <div className="font-inherit">
      <Navbar />

      <div className="bg-white border border-[#dcdcdc] p-5 mt-10 rounded-lg shadow-sm w-full sm:w-[90%] md:w-[70%] lg:w-[50%] ml-0 sm:ml-2 md:ml-3 lg:ml-5">
        <h2 className="font-bold text-2xl">Product Creation</h2>

        <p className="text-sm text-gray-600 font-normal mt-1">
          Create and manage your product listings with ease and full control.
        </p>

        <div className="grid grid-cols-1 gap-5 mt-6">
          <div>
            <label className="text-sm font-medium text-gray-600">
              Product Name
            </label>

            <InputField
              type="text"
              placeholder="Enter product name"
              className="w-full mt-1.5 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              Product Description
            </label>

            <InputField
              type="text"
              placeholder="Enter product description"
              className="w-full mt-1.5 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={productDescription}
              onChange={(e) => setProductDescription(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              Product Price
            </label>

            <InputField
              type="text"
              placeholder="Enter product price"
              className="w-full mt-1.5 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={productPrice}
              onChange={(e) => setProductPrice(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              Product Category
            </label>

            <InputCategory
              className="w-full mt-1.5 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={productCategory}
              onChange={(e) => setProductCategory(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              Product Brand
            </label>

            <InputField
              type="text"
              placeholder="Enter product brand"
              className="w-full mt-1.5 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={productBrand}
              onChange={(e) => setProductBrand(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              Stock Quantity
            </label>

            <InputField
              type="number"
              placeholder="Enter stock quantity"
              className="w-full mt-1.5 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={productStock}
              onChange={(e) => setProductStock(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              Product Material
            </label>

            <InputField
              type="number"
              placeholder="ABS Plastic + Silicone"
              className="w-full mt-1.5 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={productMaterial}
              onChange={(e) => setProductMaterial(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              Product Size
            </label>

            <InputField
              type="number"
              placeholder="S,M,L,XL"
              className="w-full mt-1.5 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={productSize}
              onChange={(e) => setProductSize(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              Product Weight
            </label>

            <InputField
              type="number"
              placeholder="250g"
              className="w-full mt-1.5 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={productWeight}
              onChange={(e) => setProductWeight(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              Product Color
            </label>

            <InputField
              type="number"
              placeholder="Blue,Green,White..."
              className="w-full mt-1.5 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={productColor}
              onChange={(e) => setProductColor(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              Product Warranty
            </label>

            <InputField
              type="number"
              placeholder="6 Months Warranty..."
              className="w-full mt-1.5 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={productWarranty}
              onChange={(e) => setProductWarranty(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              Product FitType
            </label>

            <InputField
              type="number"
              placeholder="Regular Fit..."
              className="w-full mt-1.5 py-2 px-3 text-sm border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={productFitType}
              onChange={(e) => setProductFitType(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              Product Image
            </label>

            <InputField
              type="text"
              placeholder="https://imageUrl.com"
              className="w-full mt-1.5 text-sm border border-[#dcdcdc] rounded-lg p-2"
              value={productImage}
              onChange={(e) => setProductImage(e.target.value)}
            />
          </div>

          {productImage && (
            <div className="bg-purple-100 rounded-lg p-5">
              <h3 className="font-bold text-lg">Image Preview</h3>

              <img
                src={productImage}
                alt="product"
                className="h-48 sm:h-56 md:h-60 mt-5 w-full object-cover rounded-lg"
              />
            </div>
          )}
        </div>

        <Button
          className="mt-4 bg-purple-600 border border-purple-600 py-2.5 cursor-pointer text-sm font-medium hover:bg-purple-500 px-5 text-white rounded-lg w-full sm:w-auto disabled:opacity-50"
          onClick={productsCreate}
          disabled={loading}
          text={
            loading ? (
              <>
                <i className="fa-solid fa-spinner fa-spin pr-2"></i>
                Creating Product...
              </>
            ) : (
              <>
                Create Product
                <i className="fa fa-arrow-right pl-2"></i>
              </>
            )
          }
        />
      </div>
    </div>
  );
};
