import { Testimonial } from "@/types/testimonial";
import Image from "next/image";

const SingleTestimonial = ({ review }: { review: Testimonial }) => {
  const { name, designation, image, content } = review;

  return (
    <article
      className="rounded-lg bg-white p-9 pt-7.5 shadow-solid-9 dark:border dark:border-strokedark dark:bg-blacksection dark:shadow-none"
      aria-label={`Testimonial from ${name}`}
    >
      <header className="mb-7.5 flex items-center justify-between border-b border-stroke pb-6 dark:border-strokedark">
        <div>
          <h3 className="mb-1.5 text-metatitle3 font-semibold text-black dark:text-white">
            {name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">{designation}</p>
        </div>

        {image && (
          <Image
            width={48}
            height={48}
            src={image}
            alt={`Photo of ${name}`}
            className="rounded-full object-cover"
          />
        )}
      </header>

      <blockquote className="text-sm text-gray-700 dark:text-gray-300">
        <p className="leading-relaxed">“{content}”</p>
      </blockquote>
    </article>
  );
};

export default SingleTestimonial;
