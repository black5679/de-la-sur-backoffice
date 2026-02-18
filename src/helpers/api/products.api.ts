import httpClient from "../httpClient";
import type { Products } from "@/types/products";

const urlBase : string = "products";

export const productsApi = {
    get: () => httpClient.get<Products[]>(`/${urlBase}`)
}