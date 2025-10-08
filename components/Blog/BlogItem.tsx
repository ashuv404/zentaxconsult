"use client";
import { Blog } from "@/types/blog";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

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

const BlogItem = ({ blog }: { blog: Blog }) => {
  const { mainImage, title, excerpt, slug, publishedAt, author } = blog;

  const truncatedTitle = title.length > 40 ? `${title.slice(0, 40)}...` : title;
  const truncatedExcerpt = excerpt && excerpt.length > 120 ? `${excerpt.slice(0, 120)}...` : excerpt;

  return (
    <motion.div
      variants={{
        hidden: {
          opacity: 0,
          y: -20,
        },
        visible: {
          opacity: 1,
          y: 0,
        },
      }}
      initial="hidden"
      whileInView="visible"
      transition={{ duration: 1, delay: 0.5 }}
      viewport={{ once: true }}
      className="animate_top rounded-lg bg-white p-4 pb-9 shadow-solid-8 dark:bg-blacksection"
    >
      <Link href={`/blog/${slug.current}`} className="block">
        {/* Image */}
        {mainImage?.asset?.url && (
          <div className="relative mb-4 h-48 w-full rounded-md overflow-hidden">
            <Image
              src={mainImage.asset.url}
              alt={mainImage.alt || title}
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 33vw"
              priority={false}
            />
          </div>
        )}

        {/* Title */}
        <h3 className="mb-3.5 line-clamp-2 text-lg font-medium text-black duration-300 hover:text-primary dark:text-white dark:hover:text-primary xl:text-itemtitle2">
          {truncatedTitle}
        </h3>

        {/* Excerpt */}
        {truncatedExcerpt && (
          <p className="line-clamp-3 text-sm text-gray-600 dark:text-gray-400 mb-3">
            {truncatedExcerpt}
          </p>
        )}

        {/* Meta information */}
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          {author?.name && <span>By {author.name}</span>}
          {publishedAt && (
            <span>{formatDate(publishedAt)}</span>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

export default BlogItem;
