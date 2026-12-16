import { Sparkles, Calendar, ArrowRight } from "lucide-react";
import { updates } from "@/lib/data/updates";

const RecentUpdates = () => {
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4 mr-2" />
            What&apos;s New
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Recent Updates
          </h2>
          <div className="w-20 h-1 bg-indigo-600 dark:bg-indigo-400 mx-auto"></div>
        </div>

        <div className="space-y-10">
          {updates.map((update) => (
            <article
              key={update.id}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-5">
                {/* Text */}
                <div className="lg:col-span-2 p-8 flex flex-col">
                  <div className="flex items-center text-sm text-indigo-600 dark:text-indigo-400 font-medium mb-3">
                    <Calendar className="w-4 h-4 mr-2" />
                    {update.date}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    {update.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-5">
                    {update.summary}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {update.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start text-sm text-gray-700 dark:text-gray-300">
                        <span className="mt-1.5 mr-3 w-2 h-2 shrink-0 bg-indigo-500 rounded-full"></span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {update.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-gradient-to-r from-indigo-100 to-violet-100 dark:from-indigo-900 dark:to-violet-900 text-indigo-700 dark:text-indigo-300 text-xs font-medium rounded-full border border-indigo-200 dark:border-indigo-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {update.link && (
                    <a
                      href={update.link.href}
                      className="mt-auto inline-flex items-center self-start px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-medium rounded-lg hover:from-indigo-700 hover:to-violet-700 transition-all">
                      {update.link.label}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </a>
                  )}
                </div>

                {/* Screenshots */}
                <div className="lg:col-span-3 p-4 sm:p-6 bg-gray-50 dark:bg-gray-900/40">
                  <div className="grid grid-cols-2 gap-4">
                    {update.images.map((img, i) => (
                      <figure
                        key={img.src}
                        className={i === 0 ? "col-span-2" : "col-span-1"}>
                        <a
                          href={img.src}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow">
                          <img
                            src={img.src}
                            alt={`${update.title} — ${img.caption}`}
                            loading="lazy"
                            className="w-full h-auto hover:scale-[1.02] transition-transform duration-500"
                          />
                        </a>
                        <figcaption className="mt-2 text-xs text-gray-500 dark:text-gray-400 text-center">
                          {img.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecentUpdates;
