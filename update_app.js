const fs = require('fs');

const file = 'src/App.tsx';
let content = fs.readFileSync(file, 'utf-8');
let lines = content.split('\n');

let hero_start = 0;
for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('{/* PERSISTENT HERO SECTION COMPACTLY ADAPTED FOR ALL PAGES */}')) {
        hero_start = i + 1;
        break;
    }
}

lines.splice(hero_start, 0, "        {activeTab !== 'home' && (");

let hero_end = 0;
for (let i = hero_start; i < lines.length; i++) {
    if (lines[i].includes('{/* CONDITIONAL PAGES RENDER SEGMENT */}')) {
        hero_end = i - 1;
        break;
    }
}

lines.splice(hero_end, 0, "        )}");

let home_start = 0;
for (let i = hero_end; i < lines.length; i++) {
    if (lines[i].includes("{activeTab === 'home' ? (")) {
        home_start = i + 1;
        break;
    }
}

let home_end = 0;
for (let i = home_start; i < lines.length; i++) {
    if (lines[i].includes(") : (") && lines[i+2].includes("WRAPPER")) {
        home_end = i;
        break;
    }
}

const new_home_content = `          <>
            <div className="bg-[#f8f9fa] min-h-screen font-sans">
              <div className="pt-8 pb-12 bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex justify-between items-end border-b-2 border-black pb-4 mb-8">
                    <div>
                      <h1 className="font-serif font-black text-5xl md:text-7xl text-slate-900 tracking-tight leading-none mb-2">
                        Retirement Insight
                      </h1>
                      <p className="font-sans text-sm text-gray-500 uppercase tracking-widest font-semibold">
                        The definitive guide to your financial future.
                      </p>
                    </div>
                    <div className="hidden md:block text-right">
                      <p className="font-sans text-xs font-bold text-gray-900 uppercase tracking-widest">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                      <p className="font-sans text-xs text-gray-500">Today's Edition</p>
                    </div>
                  </div>

                  {featuredArticles.length > 0 && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 cursor-pointer group" onClick={() => handleSelectTopic(featuredArticles[0].topic, featuredArticles[0].subTopic)}>
                      <div className="lg:col-span-8 overflow-hidden relative">
                        <div className="aspect-[16/9] w-full overflow-hidden bg-gray-100">
                          {featuredArticles[0].imageUrl ? (
                            <img src={featuredArticles[0].imageUrl} alt={featuredArticles[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-[#1080C5]/10">
                              {getArticleIcon(featuredArticles[0].iconKey)}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="lg:col-span-4 flex flex-col justify-center">
                        <span className="font-sans text-[10px] uppercase tracking-widest text-[#1080C5] font-bold mb-3 border-b border-gray-200 pb-2 inline-block w-fit">
                          {featuredArticles[0].category}
                        </span>
                        <h2 className="font-serif font-black text-3xl md:text-4xl text-slate-900 leading-tight mb-4 group-hover:text-[#1080C5] transition-colors">
                          {featuredArticles[0].title}
                        </h2>
                        <p className="font-sans text-base text-gray-600 leading-relaxed mb-6">
                          {featuredArticles[0].description}
                        </p>
                        <span className="font-mono text-xs text-gray-400 font-bold uppercase">{featuredArticles[0].readTime}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex items-center justify-between border-b border-gray-300 pb-2 mb-8">
                  <h3 className="font-sans font-bold text-lg uppercase tracking-wider text-slate-900">Latest Coverage</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                  {featuredArticles.slice(1).map((article, idx) => (
                    <div key={idx} className="group cursor-pointer flex flex-col" onClick={() => handleSelectTopic(article.topic, article.subTopic)}>
                      <div className="aspect-[4/3] w-full mb-4 overflow-hidden bg-gray-100">
                        {article.imageUrl ? (
                          <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gray-50 text-gray-400">
                            {getArticleIcon(article.iconKey)}
                          </div>
                        )}
                      </div>
                      <span className="font-sans text-[10px] uppercase tracking-widest text-[#1080C5] font-bold mb-2">
                        {article.category}
                      </span>
                      <h4 className="font-serif font-bold text-xl text-slate-900 leading-snug mb-2 group-hover:text-[#1080C5] transition-colors">
                        {article.title}
                      </h4>
                      <p className="font-sans text-sm text-gray-600 line-clamp-3 mb-3 flex-grow">
                        {article.description}
                      </p>
                      <span className="font-mono text-[10px] text-gray-400 font-bold uppercase">{article.readTime}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>`;

lines.splice(home_start, home_end - home_start, new_home_content);

fs.writeFileSync(file, lines.join('\\n'), 'utf-8');
console.log('done');
