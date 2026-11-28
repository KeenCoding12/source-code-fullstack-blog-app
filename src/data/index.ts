import { supabase } from "../utils/supabase";
import { type newPost, type Posts } from "../types";

export const fetchPosts = async (): Promise<Posts[]> => {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const createPost = async (
  post: newPost,
  imageFile: File,
): Promise<Posts> => {
  // file path
  const filePath = `${post.title}-${Date.now()}-${imageFile.name}`;
  //upload img
  const { error: imageUploadError } = await supabase.storage
    .from("post_img")
    .upload(filePath, imageFile);
  // get the image url
  const { data: publicUrl } = supabase.storage
    .from("post_img")
    .getPublicUrl(filePath);

  if (imageUploadError) throw new Error(imageUploadError.message);
  // get user
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) throw new Error("Please login first");
  // create post
  const { data, error } = await supabase
    .from("posts")
    .insert({
      ...post,
      user_id: user.id,
      author_img_url:
        user.user_metadata?.avatar_url || user.user_metadata?.picture || null,
      author_name:
        user.user_metadata?.full_name || user.user_metadata?.name || user.email,
      image_url: publicUrl.publicUrl,
    })
    .select("*")
    .single();

  if (error) throw new Error(error.message);

  return data;
};

export const fetchPostById = async (id: string): Promise<Posts | null> => {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
};

export const deletePost = async (id: string): Promise<void> => {
  const { error } = await supabase.from("posts").delete().eq("id", id);

  if (error) throw new Error(error.message);
};
