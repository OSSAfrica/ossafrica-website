import { useQuery } from "@tanstack/react-query";
import { fetchJson } from "../lib/api";

export interface Partner {
  id: string;
  type: string;
  attributes: {
    name: string;
    description: string;
    logo: string;
    website_url: string;
  };
}

interface PartnersResponse {
  data: Partner[];
  meta: {
    pagination: {
      page: number;
      pages: number;
      count: number;
    };
  };
}

export function usePartners() {
  return useQuery({
    queryKey: ["partners"],
    queryFn: () => fetchJson<PartnersResponse>("/content/partners/"),
  });
}
