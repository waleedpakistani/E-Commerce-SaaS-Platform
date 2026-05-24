import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const GetAllProducts = () => {
  return useQuery({
    queryKey: ["all-products"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3000/products");
      return res.data;
    },
  });
};
