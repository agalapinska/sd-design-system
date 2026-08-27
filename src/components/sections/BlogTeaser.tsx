import Image from "next/image";
import Link from "next/link";
import ArrowLink from "@/components/ui/ArrowLink";
import Button from "@/components/ui/Button";
import { blog } from "@/content/home";

export default function BlogTeaser() {
  return (
    <section id="blog" className="bg-white">
      <div className="container-page section-y flex flex-col gap-10 lg:gap-16">
        <div className="flex max-w-3xl flex-col gap-3 lg:gap-4">
          <h2 className="font-display text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] text-gray-900 sm:text-[32px] lg:text-[36px] lg:leading-[44px]">
            {blog.title}
          </h2>
          <p className="font-display text-base leading-7 text-gray-600 lg:text-xl lg:leading-[30px]">
            {blog.lead}
          </p>
        </div>

        <ul className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {blog.posts.map((post) => (
            <li key={post.href} className="group flex flex-col gap-6 lg:gap-8">
              <Link href={post.href} className="relative aspect-[16/10] overflow-hidden rounded-lg lg:aspect-[416/280]">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 416px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between gap-6 lg:gap-8">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    <time
                      dateTime={post.date}
                      className="font-display text-base font-medium leading-[18px] text-gray-500/80"
                    >
                      {post.dateLabel}
                    </time>
                    <h3 className="text-lg font-medium leading-7 text-gray-900 lg:text-xl lg:leading-8">
                      <Link href={post.href} className="hover:text-brand-700">
                        {post.title}
                      </Link>
                    </h3>
                  </div>
                  <p className="text-sm font-medium leading-6 tracking-[0.02em] text-gray-500 lg:text-base">
                    {post.excerpt}
                  </p>
                </div>

                <ArrowLink href={post.href}>Przejdź do wpisu</ArrowLink>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-8 lg:gap-16">
          <hr className="border-gray-100" />
          <Button href={blog.cta.href} size="md" className="self-start">
            {blog.cta.label}
            <Image
              src="/img/arrow-up-right-white.svg"
              alt=""
              width={20}
              height={20}
              className="size-5"
            />
          </Button>
        </div>
      </div>
    </section>
  );
}
