import axios from "axios";
import type { Post } from "./types";

const API_BASE = "http://localhost:3001/api";

export async function getPosts(category: string): Promise<Post[]> {
  const response = await axios.get<Post[]>(`${API_BASE}/posts/${category}`);
  return response.data;
}

