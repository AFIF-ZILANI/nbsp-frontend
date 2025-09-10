import axios from "axios";
import {useMutation} from "@tanstack/react-query"

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api",
  withCredentials: true, // if you use cookies, otherwise skip
});


async function usePost(endpoint: string, data: any) {
  const res = await api.post(endpoint, data, {
    headers: { "Content-Type": "application/json" },
  });
  return res.data;
}

export function useUploadPdf(endpoint: string, data: any) {
  return useMutation({ mutationFn: () => usePost(endpoint, data) });
}