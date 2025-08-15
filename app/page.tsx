import Image from "next/image";
import Link from "next/link";

async function getBlogPost() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data = await res.json();
  return data;
}
export default async function Home() {
  const blogPosts = await getBlogPost();
  return (
    <div>
      <h1>Blog Post</h1>
      {blogPosts.map((post: any) => (
        <Link href={`/blog/${post.id}`} key={post.id} style={{ textDecoration: "none",  display: "block", padding: "10px", border: "1px solid #ccc", borderRadius: "5px", marginBottom: "10px" }}>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </Link>
      ))}
    </div>
  );
}

