import { getUserCategory } from "../hook/GetUserCategories";

export const InputCategory = ({ className, onChange, value }) => {
  let userId = localStorage.getItem("userId");
  const { data: storeCategories = [] } = getUserCategory(userId);
  return (
    <div>
      <select className={className} onChange={onChange} value={value}>
        <option>Select Category</option>
        {storeCategories.map((item) => (
          <option>{item.categories}</option>
        ))}
      </select>
    </div>
  );
};
