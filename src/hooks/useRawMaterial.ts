import { rawMaterialsApi } from "@/helpers/api/raw-materials.api";
import type { Gems } from "@/types/raw-materials";
import { useCallback, useState } from "react";

const useRawMaterial = () => {
    const [gems, setGems] = useState<Gems[]>([]);
    const getGems = useCallback(async () => {
        const res = await rawMaterialsApi.getGems();
        if (res.data){
            setGems(res.data);
        }
    },[]);

    return { getGems, gems }
}

export default useRawMaterial;