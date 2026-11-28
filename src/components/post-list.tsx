import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchPosts } from "../data";
import { Link } from "react-router";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

export default function PostList() {
  const { data, isError, error, isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  if (isError) {
    return (
      <div className="container">
        <p>{error.message}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="container mt-20 flex items-center flex-col">
        <p className="text-xl">Loading...</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="container mt-20 flex items-center flex-col">
        <p className="text-xl">No posts found.</p>
      </div>
    );
  }
  return (
    <ul className="grid gap-8 sm:grid-cols-2  mt-6">
      {data?.map((post) => (
        <li key={post.title}>
          <Link to={`${post.id}`}>
            <Card className="hover:shadow">
              <CardContent className="space-y-2">
                {/* img */}
                <div className="h-46 overflow-y-hidden aspect-video w-full bg-gray-400">
                  <img
                    src={post.image_url || ""}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* title */}
                <h3 className="text-xl line-clamp-2">{post.title}</h3>
                {/* user info */}
                <div className="flex gap-2 border-t pt-2">
                  {/* avatar */}
                  <Avatar>
                    <AvatarImage
                      src={post.author_img_url || ""}
                      alt={post.author_name || "Author"}
                    />
                    <AvatarFallback></AvatarFallback>
                  </Avatar>
                  {/* name & created_at */}
                  <div>
                    <h3 className="font-semibold">
                      {post.author_name || "Anonymous"}
                    </h3>
                    <p className="text-stone-500">
                      {new Date(post.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </li>
      ))}
    </ul>
  );
}
