import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const createBuyerOrder = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (order) => {
      const res = await axios.post("http://localhost:3000/order", order);
      return res.data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries(["order"]);
    },
  });

  return [mutation];
};
