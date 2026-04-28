import Link from "next/link";
import { BlogPost } from "@/types";
import { formatDate } from "@/lib/utils";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:shadow-md">
      <p className="text-xs text-muted-foreground">
        {formatDate(post.date)} · {post.readingTime}
      </p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight">
        <Link href={`/blog/${post.slug}`} className="hover:text-primary">
          {post.title}
        </Link>
      </h2>
      <p className="mt-3 text-sm text-muted-foreground">{post.excerpt}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-muted px-3 py-1 text-xs">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
