import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const CreateUser = () => {
  const queryClient = useQueryClient();

  const addMutation = useMutation({
    mutationFn: async (users) => {
      const res = await axios.post("http://localhost:3000/users", users);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["users"]);
    },
  });
  return [addMutation];
};
