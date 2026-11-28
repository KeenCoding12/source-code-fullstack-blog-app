import { type Tables } from "../types/database.types";

export type Posts = Tables<"posts">;

export type newPost = Pick<Posts, "title" | "content">;
