import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePost, fetchPostById } from "../data";
import { useNavigate } from "react-router";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { RiDeleteBin2Line } from "@remixicon/react";
import { useAuth } from "@/context/auth-context";
import DOMPurify from "dompurify";

export default function PostDetails({ postId }: { postId: string }) {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data, isError, error, isLoading } = useQuery({
    queryKey: ["post", postId],
    queryFn: () => fetchPostById(postId),
  });

  const deleteMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ["posts"],
      });

      navigate("/", { replace: true });
    },
    onError: (error) => {
      console.log("Failed to delete Post:", error);
    },
  });

  if (isLoading) {
    return (
      <div className="container mt-10">
        <p className="text-xl font-semibold">Loading...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container">
        <p>{error.message}</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container mt-10">
        <p className="text-xl font-semibold">Post not found.</p>
      </div>
    );
  }

  const isOwner = user?.id === data.user_id;
  const html = DOMPurify.sanitize(data.content);
  const handleDelete = () => {
    deleteMutation.mutate(data.id);
  };
  return (
    <section>
      <div className="container mt-10">
        {/* title */}
        <h1 className="text-3xl font-semibold capitalize mb-2">
          {data?.title}
        </h1>
        {/* User info */}
        <div className="flex gap-2 border-t items-center py-4">
          {/* avatar */}
          <Avatar>
            <AvatarImage
              src={data.author_img_url || ""}
              alt={data.author_name || "Author"}
            />
            <AvatarFallback></AvatarFallback>
          </Avatar>
          {/* name & created_at */}
          <div>
            <h3 className="font-semibold">{data.author_name || "Anonymous"}</h3>
            <p className="text-stone-500">
              {new Date(data.created_at).toLocaleDateString()}
            </p>
          </div>
        </div>
        {/* Delete button */}
        <div>
          {isOwner ? (
            <Button size={"lg"} variant={"destructive"} onClick={handleDelete}>
              <RiDeleteBin2Line />
              Delete
            </Button>
          ) : null}
        </div>
        {/* Post image */}
        <div className="h-75 w-full flex items-center justify-center overflow-hidden mt-4">
          <img src={data.image_url || ""} alt={data.title} />
        </div>
        {/* content */}
        <div
          className="prose prose-sm sm:prose-base dark:prose-invert max-w-none mt-4 w-full min-w-0 wrap-break-word [&_img]:max-w-full [&_img]:h-auto [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto [&_pre]:overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </section>
  );
}
