import { apiClient } from "./httpClient";

export const pipelinesApi = {
  parse: async ({ nodes, edges }) =>
    apiClient.post("/pipelines/parse", { nodes, edges }),
};
