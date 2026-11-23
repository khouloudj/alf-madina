import { useQuery } from "@tanstack/react-query";
import { getShelves } from "@/services/library.service";

export const useShelves = () => useQuery({ queryKey: ["shelves"], queryFn: getShelves });
