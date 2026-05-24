import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const createUserCategories = () => {
  const queryClient = useQueryClient();

  const addMutation = useMutation({
    mutationFn: async (categories) => {
      const res = await axios.post(
        "http://localhost:3000/categories",
        categories
      );
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["categories"]);
    },
  });
  return [addMutation];
};
