import {
  useQuery,
  useMutation,
  useQueryClient
} from "@tanstack/react-query";
import { getMovies, getMovie, createMovie } from "../api";

export function useMovies() {
  return useQuery({
    queryKey: ["movies"],
    queryFn: getMovies
  });
}
export function useMovie(id) {
  return useQuery({
    queryKey: ["movies", id],
    queryFn: () => getMovie(id)
  });
}
export function useCreateMovie() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createMovie,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["movies"],
      });
    },
  });
}