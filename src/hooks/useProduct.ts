import { productsApi } from "@/helpers/api/products.api";
import type { Products } from "@/types/products";
import { useCallback, useState } from "react"

const useProduct = () => {
    const [products, setProducts] = useState<Products[]>([]);
    const getProducts = useCallback(async () => {
        const res = await productsApi.get();
        if (res.data){
            setProducts(res.data);
        }
    },[]);

    return { getProducts, products }
}

export default useProduct;