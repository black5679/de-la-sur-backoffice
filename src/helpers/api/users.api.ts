import type { Users } from "@/types/user";
import httpClient from "../httpClient";

export const usersApi = {
    login: (data: LoginRequest) => httpClient.post<any>('/users', data),
    getUsers: () => httpClient.get<Users[]>('/users')
}

export type LoginRequest = {
    email: string;
    password: string;
}