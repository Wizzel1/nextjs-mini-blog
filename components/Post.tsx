
async function getBlogPost(id: string) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const data = await res.json();
    return data;
}

export default async function Post({ id }: { id: string }) {
    const blogPost = await getBlogPost(id);
    return (
        <div>
            <h1>{blogPost.title}</h1>
            <p>{blogPost.body}</p>
        </div>
    )
}