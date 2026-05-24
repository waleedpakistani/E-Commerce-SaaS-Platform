import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const UpdateOrder = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (updateData) => {
      const res = await axios.patch(
        `http://localhost:3000/order/${updateData.id}`,
        {
          status: updateData.status,
        }
      );
      return res.data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["order"],
      });
    },
  });

  return [mutation];
};
