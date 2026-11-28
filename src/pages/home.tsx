import PostList from "../components/post-list";
import { useAuth } from "@/context/auth-context";

export default function Home() {
  const { user } = useAuth();
  return (
    <section>
      <div className="container">
        {/* Hero section */}
        <div className="pt-16 pb-6 space-y-2">
          <p>The Inkwell journal</p>
          <h1 className="text-3xl md:text-4xl font-semibold">
            Stories worth slowing down for.
          </h1>
          <p className="max-w-lg text-gray-600 dark:text-gray-400">
            A simple place to publish what you are thinking about. Read freely
            sign in with Google when you are ready to write.
          </p>
          <p>Welcome! {user?.user_metadata.name || ""}</p>
        </div>
        {/* post list */}
        <div className="border-t pt-7">
          <h2 className="section-title">Latest posts</h2>
          <PostList />
        </div>
      </div>
    </section>
  );
}
