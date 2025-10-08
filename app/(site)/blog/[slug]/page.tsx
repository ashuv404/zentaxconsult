import { notFound } from "next/navigation";
import Image from "next/image";
import { client } from "@/sanity/lib/client";
import { groq } from "next-sanity";
import { PortableText } from "@portabletext/react";
import RelatedPost from "@/components/Blog/RelatedPost";
import SharePost from "@/components/Blog/SharePost";

interface BlogPostProps {
  params: Promise<{ slug: string }>;
}

// Consistent date formatting function to prevent hydration mismatch
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC'
  };
  return date.toLocaleDateString('en-US', options);
};

const query = groq`*[_type == "post" && slug.current == $slug][0]{
  _id,
  title,
  body,
  excerpt,
  publishedAt,
  mainImage {
    asset->{url},
    alt
  },
  author->{name, image},
  categories[]->{title, slug}
}`;

const portableTextComponents = {
  block: {
    h1: ({ children }: any) => (
      <h1 className="mb-6 text-3xl font-bold leading-tight text-black dark:text-white sm:text-4xl md:text-[45px] lg:text-4xl xl:text-[45px]">
        {children}
      </h1>
    ),
    h2: ({ children }: any) => (
      <h2 className="mb-4 text-[26px] font-bold leading-tight text-black dark:text-white sm:text-3xl md:text-4xl">
        {children}
      </h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="mb-10 text-xl font-semibold leading-tight text-black dark:text-white sm:text-2xl sm:leading-tight lg:text-xl lg:leading-tight xl:text-2xl xl:leading-tight">
        {children}
      </h3>
    ),
    h4: ({ children }: any) => (
      <h4 className="text-xl font-semibold leading-tight text-black dark:text-white sm:text-2xl sm:leading-tight lg:text-xl lg:leading-tight xl:text-2xl xl:leading-tight">
        {children}
      </h4>
    ),
    h5: ({ children }: any) => (
      <h5 className="mb-3 text-lg font-semibold leading-tight text-black dark:text-white sm:text-xl">
        {children}
      </h5>
    ),
    normal: ({ children }: any) => (
      <p className="mb-8 text-base leading-relaxed text-titlebgdark dark:text-waterloo">
        {children}
      </p>
    ),
    blockquote: ({ children }: any) => (
      <blockquote className="relative z-10 mb-10 overflow-hidden rounded-xs bg-manatee p-8 text-center text-base font-medium italic text-black dark:bg-titlebgdark md:py-9 lg:px-10">
        {children}
      </blockquote>
    ),
  },
  marks: {
    link: ({ children, value }: any) => (
      <a
        href={value.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary underline hover:text-primary/80 dark:text-primary dark:hover:text-primary/80"
      >
        {children}
      </a>
    ),
    strong: ({ children }: any) => (
      <strong className="text-primary dark:text-waterloo">{children}</strong>
    ),
    em: ({ children }: any) => (
      <em className="italic">{children}</em>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="mb-10 list-inside list-disc text-titlebgdark dark:text-waterloo">
        {children}
      </ul>
    ),
    number: ({ children }: any) => (
      <ol className="mb-10 list-inside list-decimal text-titlebgdark dark:text-waterloo">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }: any) => (
      <li className="mb-2 text-base text-titlebgdark dark:text-waterloo">{children}</li>
    ),
    number: ({ children }: any) => (
      <li className="mb-2 text-base text-titlebgdark dark:text-waterloo">{children}</li>
    ),
  },
  types: {
    image: ({ value }: any) => {
      // Check if the image asset URL exists
      if (!value?.asset?.url) {
        return (
          <div className="my-8 flex h-64 w-full items-center justify-center bg-gray-200 dark:bg-gray-700 rounded-lg">
            <svg
              className="h-12 w-12 text-gray-400"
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
        );
      }

      return (
        <div className="my-8">
          <Image
            src={value.asset.url}
            alt={value.alt || "Blog image"}
            width={800}
            height={400}
            className="rounded-lg object-cover w-full"
          />
          {value.alt && (
            <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
              {value.alt}
            </p>
          )}
        </div>
      );
    },
  },
};

const BlogPostPage = async ({ params }: BlogPostProps) => {
  const { slug } = await params;

  const post = await client.fetch(query, { slug });

  if (!post) {
    notFound();
  }

  return (
    <section className="pb-20 pt-35 lg:pb-25 lg:pt-45 xl:pb-30 xl:pt-50">
      <div className="mx-auto max-w-c-1390 px-4 md:px-8 2xl:px-0">
        <div className="flex flex-col-reverse gap-7.5 lg:flex-row xl:gap-12.5">
          {/* Sidebar */}
          <div className="md:w-1/2 lg:w-[32%]">
            <div className="animate_top mb-10 rounded-md border border-stroke bg-white p-3.5 shadow-solid-13 dark:border-strokedark dark:bg-blacksection">
              <form>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search Here..."
                    className="w-full rounded-lg border border-stroke px-6 py-4 shadow-solid-12 focus:border-primary focus:outline-hidden dark:border-strokedark dark:bg-black dark:shadow-none dark:focus:border-primary"
                  />
                  <button
                    className="absolute right-0 top-0 p-5"
                    aria-label="search-icon"
                  >
                    <svg
                      className="fill-black transition-all duration-300 hover:fill-primary dark:fill-white dark:hover:fill-primary"
                      width="21"
                      height="21"
                      viewBox="0 0 21 21"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M9.61 0C4.298 0 0 4.298 0 9.61s4.298 9.61 9.61 9.61 9.61-4.298 9.61-9.61S14.922 0 9.61 0zM15.625 10.875C15.625 6.009 11.616 2 6.75 2S-2.125 6.009-2.125 10.875 1.884 19.75 6.75 19.75s8.875-3.991 8.875-8.875z"
                        fill=""
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="m16.875 15.443 3.107 3.107 1.318-1.318-3.107-3.107-1.318 1.318z"
                        fill=""
                      />
                    </svg>
                  </button>
                </div>
              </form>
            </div>

            <RelatedPost />
          </div>

          {/* Main Content */}
          <div className="lg:w-2/3">
            <div className="animate_top rounded-md border border-stroke bg-white p-7.5 shadow-solid-13 dark:border-strokedark dark:bg-blacksection md:p-10">
              {/* Post Image */}
              {post.mainImage?.asset?.url && (
                <div className="relative mb-6 h-64 w-full overflow-hidden rounded-md md:h-80">
                  <Image
                    src={post.mainImage.asset.url}
                    alt={post.mainImage.alt || post.title}
                    fill
                    className="object-cover object-center"
                    priority
                  />
                </div>
              )}

              {/* Post Meta */}
              <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                {post.author?.name && (
                  <span className="flex items-center gap-2">
                    {post.author.image?.asset?.url && (
                      <Image
                        src={post.author.image.asset.url}
                        alt={post.author.name}
                        width={24}
                        height={24}
                        className="rounded-full"
                      />
                    )}
                    By {post.author.name}
                  </span>
                )}
                {post.publishedAt && (
                  <span>{formatDate(post.publishedAt)}</span>
                )}
                {post.categories && post.categories.length > 0 && (
                  <div className="flex gap-2">
                    {post.categories.map((category: any) => (
                      <span
                        key={category._id}
                        className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary"
                      >
                        {category.title}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Post Title */}
              <h1 className="mb-6 text-3xl font-bold leading-tight text-black dark:text-white sm:text-4xl md:text-[45px] lg:text-4xl xl:text-[45px]">
                {post.title}
              </h1>

              {/* Post Excerpt */}
              {post.excerpt && (
                <p className="mb-8 text-lg leading-relaxed text-gray-600 dark:text-gray-400 italic">
                  {post.excerpt}
                </p>
              )}

              {/* Post Content */}
              <div className="blog-details">
                <PortableText value={post.body} components={portableTextComponents} />
              </div>

              <SharePost />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogPostPage;
