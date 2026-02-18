import type { Gems } from "@/types/raw-materials";
import httpClient from "../httpClient";

const urlBase : string = "rawMaterials";

export const rawMaterialsApi = {
    getGems: () => httpClient.get<Gems[]>(`/${urlBase}/gems`)
}