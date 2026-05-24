import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const getUserOrders = (userId) => {
  const { data, error, isLoading } = useQuery({
    queryKey: ["shippingInfo", userId],
    queryFn: async () => {
      const res = await axios.get(
        `http://localhost:3000/shippingInfo?userId=${userId}`
      );
      return res.data;
    },
    enabled: !!userId,
  });
  return { data, error, isLoading };
};
