import cn from "classnames";
import Link from "next/link";
import Image from "next/image";

type Props = {
  title: string;
  src: string;
  slug?: string;
  single?: boolean;
  loading?: "eager" | "lazy";
};

const CoverImage = ({ title, src, slug, single=false, loading="lazy" }: Props) => {
  const image = (
    <Image
      src={src}
      alt={`Cover Image for "${title}"`}
      className={cn("", {
        "transition-shadow duration-200 md:h-200 w-auto object-contain": slug,
        "w-full shadow-sm": !slug
      })}
      width={1000}
      height={1300}
      sizes={single? "(min-width: 768px) 997px, 100vw" : "(min-width: 768px) 997px, 100vw"}
      loading={loading}
    />
  );
  return (
    <div className="sm:mx-0">
      {slug ? (
        <Link href={`/gallery/${slug}`} aria-label={title}>
          {image}
        </Link>
      ) : (
        image
      )}
    </div>
  );
};

export default CoverImage;
