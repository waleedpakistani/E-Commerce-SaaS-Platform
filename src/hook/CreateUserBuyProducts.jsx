import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const createUserBuyProducts = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (cartItems) => {
      const res = await axios.post(
        "http://localhost:3000/cartItems",
        cartItems
      );
      return res.data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries(["cartItems"]);
    },
  });

  return [mutation];
};
