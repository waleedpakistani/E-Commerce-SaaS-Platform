import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const GetUser = () => {
  const { data, error, isLoading } = useQuery({
    queryKey: ["users"],

    queryFn: async () => {
      const res = await axios.get("http://localhost:3000/users");
      return res.data;
    },
  });
  return { data, error, isLoading };
};
