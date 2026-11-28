import CreatePostForm from "../components/create-post-form";

export default function CreatePost() {
  return (
    <section>
      <div className="container mt-10 space-y-9">
        {/* title */}
        <div>
          <p>New story</p>
          <h2 className="section-title">Create your blog</h2>
          <p>
            Give it a title, write the body, and add a cover image if you like.
          </p>
        </div>
        {/* create post form */}
        <div>
          <CreatePostForm />
        </div>
      </div>
    </section>
  );
}
