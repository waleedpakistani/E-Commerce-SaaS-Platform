import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const DeleteUserBuyProducts = () => {
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      return await axios.delete(`http://localhost:3000/cartItems/${id}`);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cartItems"],
      });
    },
  });

  return [deleteMutation];
};
