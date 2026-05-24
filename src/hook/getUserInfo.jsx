import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const getSellerInfo = (sellerId) => {
  return useQuery({
    queryKey: ["shipping-info", sellerId],

    queryFn: async () => {
      const res = await axios.get(
        `http://localhost:3000/shippingInfo?sellerId=${sellerId}`
      );
      return res.data;
    },

    enabled: !!sellerId,
  });
};
