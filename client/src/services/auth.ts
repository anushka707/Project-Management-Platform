import { api } from "./api";
import type { User } from "../types";

export type AuthResponse = {
  access_token: string;
  token_type: string;
  user: User;
};

export type SignupPayload = {
  name: string;
  email: string;
  password: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export const authService = {
  signup: async (payload: SignupPayload) => {
    const { data } = await api.post<AuthResponse>("/signup", payload);
    return data;
  },
  login: async (payload: LoginPayload) => {
    const { data } = await api.post<AuthResponse>("/login", payload);
    return data;
  },
  profile: async () => {
    const { data } = await api.get<User>("/profile");
    return data;
  },
  updateProfile: async (payload: Partial<User>) => {
    const { data } = await api.put<User>("/profile", payload);
    return data;
  },
};

