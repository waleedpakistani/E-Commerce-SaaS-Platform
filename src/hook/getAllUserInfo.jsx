import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const GetAllUserInfo = () => {
  return useQuery({
    queryKey: ["all-shippingInfo"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3000/shippingInfo");
      return res.data;
    },
  });
};
