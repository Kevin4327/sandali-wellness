import { Metadata } from "next";
import Link from "next/link";
import { Clock, Calendar, ArrowRight } from "lucide-react";
import { BLOG_POSTS_DATA } from "@/lib/data";

export const metadata: Metadata = {
  title: "Ayurveda Wellness Articles & Travel Guides | Sandali Hikkaduwa",
  description:
    "Explore educational articles about traditional Ayurveda in Sri Lanka, what to expect during your first massage in Hikkaduwa, and therapy comparisons.",
};

export default function BlogIndexPage() {
  return (
    <div className="py-16 sm:py-24 bg-[#fcfaf7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#5e7a57]">
            Knowledge & Insights
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#132a1e] mt-3 mb-4">
            Ayurvedic Wellness Articles
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Practical guides and wisdom to help travellers understand authentic Ceylon Ayurveda and choose the right therapeutic rituals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS_DATA.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-stone-200/80 flex flex-col group"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-[#132a1e]/90 text-white text-[11px] font-medium px-3 py-1 rounded-full backdrop-blur-sm">
                  {post.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-stone-400 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#c09443]" />
                      {post.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#c09443]" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="font-serif text-xl font-bold text-[#132a1e] mb-3 group-hover:text-[#5e7a57] transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-stone-600 text-xs sm:text-sm line-clamp-3 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#132a1e] group-hover:text-[#5e7a57] transition-colors"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
