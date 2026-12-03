import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllPosts, getPostBySlug } from '@/lib/api';
import markdownToHtml from '@/lib/markdownToHtml';
import Alert from '@/app/_components/alert';
import Container from '@/app/_components/container';
import Header from '@/app/_components/header';
import { PostBody } from '@/app/_components/post-body';
import { PostHeader } from '@/app/_components/post-header';
import { PostGallery } from '@/app/_components/post-gallery';

export default async function Post(props: Params) {
  const params = await props.params;
  const post = getPostBySlug(params.slug);

  if (!post) {
    return notFound();
  }

  const content = await markdownToHtml(post.content || '');

  return (
    <main>
      <Alert preview={post.preview} />
      <Container>
        <Header galleryIndex={false} />
        <article className="mb-16 lg:w-8/12 mx-auto">
          <PostHeader
            title={post.title}
            coverImage={post.coverImage}
            date={post.date}
            author={post.author}
            technicalData={post.technicalData}
          />
          <PostBody content={content} />
        </article>
        <div className="mb-16 lg:w-11/12 mx-auto">
          {post.gallery && <PostGallery gallery={post.gallery} />}
        </div>
      </Container>
    </main>
  );
}

type Params = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata(props: Params): Promise<Metadata> {
  const params = await props.params;
  const post = getPostBySlug(params.slug);

  if (!post) {
    return notFound();
  }

  const title = `${post.title} | TintaLimón`;

  return {
    title,
    openGraph: {
      title,
      images: ['https://tintalimon.com' + post.ogImage.url],
    },
  };
}

export async function generateStaticParams() {
  const posts = getAllPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}
