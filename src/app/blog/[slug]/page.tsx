import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Share2, BookOpen } from "lucide-react";
import { BLOG_POSTS_DATA, BUSINESS_CONFIG } from "@/lib/data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS_DATA.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS_DATA.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: `${post.title} | Sandali Ayurvedic Wellness`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.imageUrl }],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS_DATA.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="py-16 sm:py-24 bg-[#fcfaf7]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5e7a57] hover:text-[#132a1e] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </Link>
        </div>

        {/* Header */}
        <header className="mb-10 text-center">
          <span className="inline-block text-xs uppercase font-semibold tracking-wider text-[#c09443] bg-[#f4ede4] px-3.5 py-1 rounded-full mb-4">
            {post.category}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#132a1e] leading-tight mb-6">
            {post.title}
          </h1>

          <div className="flex items-center justify-center gap-4 text-xs text-stone-500">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#c09443]" />
              {post.date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#c09443]" />
              {post.readTime}
            </span>
          </div>
        </header>

        {/* Hero Image */}
        <div className="rounded-3xl overflow-hidden shadow-lg aspect-[16/9] mb-12">
          <img
            src={post.imageUrl}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="prose prose-stone max-w-none text-stone-700 leading-relaxed text-base sm:text-lg space-y-6">
          <p className="font-medium text-stone-800 italic border-l-4 border-[#c09443] pl-4 py-1 text-base">
            {post.excerpt}
          </p>

          <div className="whitespace-pre-line">
            {post.content}
          </div>
        </div>

        {/* Treatment CTA Box */}
        <div className="mt-16 bg-[#132a1e] rounded-3xl p-8 sm:p-10 text-white text-center">
          <h3 className="font-serif text-2xl font-bold mb-3">
            Ready to Experience Traditional Ayurvedic Therapy?
          </h3>
          <p className="text-stone-300 text-sm max-w-md mx-auto mb-6">
            Book an appointment online at Sandali Wellness Centre in Hikkaduwa or message us for consultation.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/book-appointment"
              className="bg-[#c09443] hover:bg-[#dfb969] text-[#132a1e] text-xs font-semibold px-6 py-3 rounded-full transition-colors"
            >
              Book Your Appointment
            </Link>
            <Link
              href="/treatments"
              className="bg-white/10 hover:bg-white/20 text-white text-xs font-medium px-6 py-3 rounded-full transition-colors"
            >
              Browse Treatments
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
