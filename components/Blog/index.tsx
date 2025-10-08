import SectionHeader from "../Common/SectionHeader";
import BlogItem from "./BlogItem";
import { getPosts } from "@/sanity/lib/queries";
import { PortableText } from "@portabletext/react";


const Blog = async () => {
  const posts = await getPosts(3); // ✅ Fetch 3 latest posts

  return (
    <section className="py-20 lg:py-25 xl:py-30">
      <div className="mx-auto max-w-c-1315 px-4 md:px-8 xl:px-0">
        <div className="animate_top mx-auto text-center">
          <SectionHeader
            headerInfo={{
              title: `NEWS & BLOGS`,
              subtitle: `Latest News & Blogs`,
              description: `Stay updated with the latest insights on tax planning, business advisory, and financial consulting.`,
            }}
          />
        </div>
      </div>

      <div className="mx-auto mt-15 max-w-c-1280 px-4 md:px-8 xl:mt-20 xl:px-0">
        <div className="grid grid-cols-1 gap-7.5 md:grid-cols-2 lg:grid-cols-3 xl:gap-10">
          {posts.map((post) => (
            <BlogItem blog={post} key={post._id} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
