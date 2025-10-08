import { getPosts } from "@/sanity/lib/queries";
import Link from "next/link";
import Image from "next/image";

const RelatedPost = async () => {
  const posts = await getPosts(3); 
  return (
    <>
      <div className="animate_top rounded-md border border-stroke bg-white p-9 shadow-solid-13 dark:border-strokedark dark:bg-blacksection">
        <h4 className="mb-7.5 text-2xl font-semibold text-black dark:text-white">
          Related Posts
        </h4>

        <div>
          {posts.map((post) => (
            <div key={post._id} className="mb-7.5 flex flex-wrap gap-4 xl:flex-nowrap 2xl:gap-6">
              <div className="max-w-45 relative h-18 w-45">
                {post.mainImage?.asset?.url ? (
                  <Image 
                    fill 
                    src={post.mainImage.asset.url} 
                    alt={post.mainImage.alt || post.title}
                    className="object-cover rounded"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gray-200 dark:bg-gray-700 rounded">
                    <svg
                      className="h-8 w-8 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                )}
              </div>
              <h5 className="text-md font-medium text-black transition-all duration-300 hover:text-primary dark:text-white dark:hover:text-primary">
                <Link href={`/blog/${post.slug.current}`}>
                  {post.title.length > 40 ? post.title.slice(0, 40) + "..." : post.title}
                </Link>
              </h5>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default RelatedPost;
