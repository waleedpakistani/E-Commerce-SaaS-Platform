import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const getUserProducts = (userId) => {
  const { data, error, isLoading } = useQuery({
    queryKey: ["products", userId],
    queryFn: async () => {
      const res = await axios.get(
        `http://localhost:3000/products?userId=${userId}`
      );
      return res.data;
    },
    enabled: !!userId,
  });

  return { data, error, loading: isLoading };
};
