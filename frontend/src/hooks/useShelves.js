import { useCallback, useSyncExternalStore } from "react";
import { useQuery } from "@tanstack/react-query";
import { getShelves } from "@/services/library.service";
import { getVersion, mergeAdditions, subscribe } from "@/services/local-additions";

/** Étagères de l'API + pays/villes ajoutés localement (mis à jour instantanément). */
export function useShelves() {
  const version = useSyncExternalStore(subscribe, getVersion);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const select = useCallback((data) => mergeAdditions(data), [version]);
  return useQuery({ queryKey: ["shelves"], queryFn: getShelves, select });
}