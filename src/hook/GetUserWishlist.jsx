import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const getUserWishlist = (userId) => {
  const { data, error, isLoading } = useQuery({
    queryKey: ["wishlist", userId],
    queryFn: async () => {
      const res = await axios.get(
        `http://localhost:3000/wishlist?userId=${userId}`
      );
      return res.data;
    },
    enabled: !!userId,
  });
  return { data, error, isLoading };
};
