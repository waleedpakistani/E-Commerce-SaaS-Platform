import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const UpdateProductQuantity = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async ({ cartId, quantity }) => {
      return axios.patch(`http://localhost:3000/cartItems/${cartId}`, {
        quantity,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["cartItems"]);
    },
  });

  return [mutation];
};
