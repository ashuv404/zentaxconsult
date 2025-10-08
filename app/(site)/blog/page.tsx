import BlogItem from "@/components/Blog/BlogItem";
import { Metadata } from "next";
import { client } from "@/sanity/lib/client";
import { groq } from "next-sanity";

export const metadata: Metadata = {
  title: "Blog - Zentax Business Consultants",
  description: "Latest insights on tax planning, business advisory, and financial consulting from Zentax experts.",
};

const query = groq`
  *[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    slug {
      current
    },
    mainImage {
      asset->{url},
      alt
    },
    excerpt,
    publishedAt,
    author->{name, image}
  }
`;

const BlogPage = async () => {
  const posts = await client.fetch(query);

  return (
    <>
      {/* <!-- ===== Blog Grid Start ===== --> */}
      <section className="py-20 lg:py-25 xl:py-30">
        <div className="mx-auto mt-15 max-w-c-1280 px-4 md:px-8 xl:mt-20 xl:px-0">
          <div className="grid grid-cols-1 gap-7.5 md:grid-cols-2 lg:grid-cols-3 xl:gap-10">
            {posts.map((post: any, key: number) => (
              <BlogItem key={key} blog={post} />
            ))}
          </div>
        </div>
      </section>
      {/* <!-- ===== Blog Grid End ===== --> */}
    </>
  );
};

export default BlogPage;
