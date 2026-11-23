import { env } from "@/config/env";
import { http } from "./http";
import * as mock from "@/mocks/mockApi";

/**
 * GET /api/library  ->  [{ id, slug, name, books: [{ id, slug, name, nameAr, flag, description, chapters,
 *   coverImage?, cities: [{ id, slug, name, region, description, org? }] }] }]
 */
export const getShelves = () => (env.useMock ? mock.getShelves() : http("/library"));
