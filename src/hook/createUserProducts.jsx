import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const createUserProducts = () => {
  const queryClient = useQueryClient();

  const addMutation = useMutation({
    mutationFn: async (products) => {
      const res = await axios.post("http://localhost:3000/products", products);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["products"]);
    },
  });
  return [addMutation];
};
