import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const getUserBuyProducts = (userId) => {
  const { data, error, isLoading } = useQuery({
    queryKey: ["cartItems", userId],
    queryFn: async () => {
      const res = await axios.get(
        `http://localhost:3000/cartItems?userId=${userId}`
      );
      return res.data;
    },
    enabled: !!userId,
  });
  return { data, error, isLoading };
};
