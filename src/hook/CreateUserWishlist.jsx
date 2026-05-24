import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const createUserWishlist = () => {
  const queryClient = useQueryClient();

  const addMutation = useMutation({
    mutationFn: async (wishlist) => {
      const res = await axios.post("http://localhost:3000/wishlist", wishlist);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["wishlist"]);
    },
  });
  return [addMutation];
};
