import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const createUserOrderInfo = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (shippingInfo) => {
      const res = await axios.post(
        "http://localhost:3000/shippingInfo",
        shippingInfo
      );
      return res.data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries(["shippingInfo"]);
    },
  });

  return [mutation];
};
