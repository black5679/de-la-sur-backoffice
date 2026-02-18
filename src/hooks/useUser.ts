import { usersApi } from "@/helpers/api/users.api";
import type { Users } from "@/types/user";
import { useCallback, useState } from "react"

const useUser = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const [users, setUsers] = useState<Users[]>([]);
    const getUsers = useCallback(async ()  => {
        setLoading(true);
        try {
            const res = await usersApi.getUsers();
            if (res.data){
                setUsers(res.data);
            }
        } catch (e: unknown){
            console.error(e);
        } finally {
            setLoading(false);
        }
    }, [])

    return { getUsers, loading, users, setUsers }
}

export default useUser;
