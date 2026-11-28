import React, { useState, type ChangeEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { createPost } from "../data";
import { type newPost } from "../types";
import ReachTextEditor from "./reach-text-editor";
import { Button } from "./ui/button";

export default function CreatePostForm() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const { mutateAsync, isError, error, isPending } = useMutation({
    mutationFn: (data: { post: newPost; imageFile: File }) => {
      return createPost(data.post, data.imageFile);
    },
  });

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedFile) return;
    try {
      await mutateAsync({
        post: {
          title,
          content,
        },
        imageFile: selectedFile,
      });
      navigate("/", { replace: true });
    } catch (error) {
      console.log("Faild to create post:", error);
    }
  };

  // handle image upload
  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid gap-3 mt-7">
        {/* title */}
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="border border-stone-500 p-2.5"
        />
        {/* content */}
        <ReachTextEditor value={content} onChange={setContent} />
      </div>
      {/* Selecte img */}
      <input
        className="border border-stone-500 w-full border-dashed p-4 mt-5 rounded-lg hover:border-amber-500 transition-colors"
        type="file"
        accept="image/*"
        onChange={handleFileUpload}
      />
      <p>{isError ? <p>{error.message}</p> : null}</p>
      {/* wrapper */}
      <div className="flex items-center gap-2 mt-6">
        <Button disabled={isPending} size={"lg"}>
          {isPending ? "Saving..." : "Save"}
        </Button>
        <Button asChild variant={"outline"} size={"lg"}>
          <Link to={"/"}>Cancel</Link>
        </Button>
      </div>
    </form>
  );
}
