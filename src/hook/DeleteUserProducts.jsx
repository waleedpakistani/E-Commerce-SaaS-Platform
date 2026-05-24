import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const DeleteUserProducts = () => {
  const queryClient = useQueryClient();

  const addMutation = useMutation({
    mutationFn: async (id) => {
      const res = await axios.delete(`http://localhost:3000/products/${id}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["products"]);
    },
  });
  return [addMutation];
};
