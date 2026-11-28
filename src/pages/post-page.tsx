import PostDetails from "../components/post-details";
import { useParams } from "react-router";

export default function PostPage() {
  const { id } = useParams();
  if (!id) {
    return <p>Post Id not found.</p>;
  }
  return (
    <div>
      <PostDetails postId={id} />
    </div>
  );
}
