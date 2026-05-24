import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const getOrder = (userId) => {
  return useQuery({
    queryKey: ["buyer-order", userId],

    queryFn: async () => {
      const res = await axios.get(
        `http://localhost:3000/order?userId=${userId}`
      );
      return res.data;
    },

    enabled: !!userId,
  });
};
