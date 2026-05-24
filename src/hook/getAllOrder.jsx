import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const GetAllOrder = () => {
  return useQuery({
    queryKey: ["all-products"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3000/order");
      return res.data;
    },
  });
};
