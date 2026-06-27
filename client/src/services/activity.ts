import { api } from "./api";
import type { Activity } from "../types";

export const activityService = {
  list: async () => {
    const { data } = await api.get<Activity[]>("/activity");
    return data;
  },
};

