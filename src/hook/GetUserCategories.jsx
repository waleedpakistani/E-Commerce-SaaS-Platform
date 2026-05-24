import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const getUserCategory = (userId) => {
  const { data, error, isLoading } = useQuery({
    queryKey: ["categories", userId],
    queryFn: async () => {
      const res = await axios.get(
        `http://localhost:3000/categories?userId=${userId}`
      );
      return res.data;
    },
    enabled: !!userId,
  });
  return { data, error, isLoading };
};
