import { Suspense } from "react";
import Post from "@/components/Post";
import LikeButton from "@/components/LikeButton";

export default async function BlogPost({ params }: { params: { id: string } }) {
    return (
        <div>
            <Suspense fallback={<div>Loading...</div>}>
                <Post id={params.id} />
            </Suspense>
            <LikeButton />
        </div>
    )
}