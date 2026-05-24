import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const getSellerOrder = (sellerId) => {
  return useQuery({
    queryKey: ["seller-order", sellerId],

    queryFn: async () => {
      const res = await axios.get(
        `http://localhost:3000/order?sellerId=${sellerId}`
      );
      return res.data;
    },

    enabled: !!sellerId,
  });
};
