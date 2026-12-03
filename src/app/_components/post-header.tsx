import { TechnicalData } from '@/interfaces/technicalData';
import Avatar from './avatar';
import CoverImage from './cover-image';
import DateFormatter from './date-formatter';
import { PostTitle } from '@/app/_components/post-title';
import { type Author } from '@/interfaces/author';

type Props = {
  title: string;
  coverImage: string;
  date: string;
  author: Author;
  technicalData?: TechnicalData;
};

export function PostHeader({
  title,
  coverImage,
  date,
  author,
  technicalData,
}: Props) {
  return (
    <>
      <PostTitle>{title}</PostTitle>
      <div className="hidden md:block md:mb-12">
        {author && <Avatar name={author.name} picture={author.picture} />}
      </div>
      <div className="mb-4 md:mb-8 sm:mx-0">
        <CoverImage title={title} src={coverImage} single loading='eager'/>
      </div>
      <div className="max-w-2xl mx-auto">
        <div className="text-sm mb-4 md:mb-6">
          {technicalData?.technique && (
            <div>
              <strong>Technique:</strong> {technicalData.technique}
            </div>
          )}
          <div>
            <strong>Date:</strong> <DateFormatter dateString={date} />
          </div>
        </div>
      </div>
    </>
  );
}
