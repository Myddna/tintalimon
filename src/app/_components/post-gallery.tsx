import { GalleryItem } from '@/interfaces/galleryItem';
import markdownStyles from './markdown-styles.module.css';
import Image from 'next/image';

type Props = {
  gallery: GalleryItem[];
};

export function PostGallery({ gallery }: Props) {
  return (
    <div className="w-full grid grid-cols-1 gap-6 md:grid-cols-2">
      {gallery.map((item, idx) => {
        return (
          <div>
            <Image
              src={item.url}
              width={1300}
              height={630}
              className="mb-3 w-full max-w-full rounded-lg object-cover object-center"
              alt={item.title}
            />
            <div className="text-sm">
              <div>
                <strong>Title: </strong>
                {item.title}
              </div>
              <div>{item.description}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
