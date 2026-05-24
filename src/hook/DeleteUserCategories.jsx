import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const DeleteUserCategories = () => {
  const queryClient = useQueryClient();

  const addMutation = useMutation({
    mutationFn: async (id) => {
      const res = await axios.delete(`http://localhost:3000/categories/${id}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["categories"]);
    },
  });
  return [addMutation];
};
