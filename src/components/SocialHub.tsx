import React from "react";
import { MessageSquare, Users, ShieldAlert, Sparkles, HelpCircle, HeartHandshake } from "lucide-react";
import { DiscussionEmbed, CommentCount } from "disqus-react";

export default function SocialHub() {
  const pageUrl = typeof window !== "undefined" ? window.location.href : "https://fwd-revised-6yys.vercel.app/social";
  const disqusShortname = "https-fwd-revised-6yys-vercel-app";
  const disqusConfig = {
    url: pageUrl,
    identifier: "fwd-social-tab-general",
    title: "FWD Insurance Community Forum",
    language: "Eng",
    remoteAuthS3: "",
    apiKey: "",
    sso: {
      name: "SampleNews",
      button: "http://example.com/images/samplenews.gif",
      icon: "http://example.com/favicon.png",
      url: "http://example.com/login/",
      logout: "http://example.com/logout/",
      profile_url: "http://example.com/profileUrlTemplate/{username}",
      width: "800",
      height: "400",
    }
  };

  const trendingTopics = [
    {
      title: "Choosing between Term Life and Critical Illness",
      replies: 18,
      tag: "Insurance Guide",
      author: "Rachel Lim"
    },
    {
      title: "Travel Insurance coverage for flight delays & disruptions",
      replies: 34,
      tag: "Travel",
      author: "Darren Tan"
    },
    {
      title: "Tips for first-time home buyers securing coverage",
      replies: 12,
      tag: "Home Owner",
      author: "Marcus Wong"
    }
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-20 py-12 space-y-12">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-primary-container to-fwd-orange-deep text-white p-8 md:p-12 rounded-3xl shadow-xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-4 max-w-2xl relative z-10">
          <span className="bg-white/10 backdrop-blur-md text-[10px] font-extrabold tracking-wider uppercase px-3 py-1 rounded-full border border-white/10 inline-block">
            FWD Social Community
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Connect, Share, and Learn Together
          </h1>
          <p className="text-xs md:text-sm opacity-90 leading-relaxed">
            Welcome to the official FWD Community Hub! Join discussions about financial planning, travel safety, home protection, and life milestones. Engage with real users and advisors in a safe, constructive space.
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 shrink-0 hidden md:block">
          <div className="text-xs font-bold text-white flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-white" />
            <span>Active Conversations</span>
          </div>
          <div className="text-2xl font-black mt-1">
            <CommentCount shortname={disqusShortname} config={disqusConfig}>
              Comments
            </CommentCount>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Main Discussion Thread Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-outline-variant/60 shadow-sm space-y-6">
            <div className="flex justify-between items-center border-b border-outline-variant/30 pb-4">
              <div className="space-y-1">
                <h3 className="font-extrabold text-lg text-on-surface tracking-tight">Community Forum</h3>
                <p className="text-xs text-on-surface-variant">Post questions, leave reviews, or share your thoughts.</p>
              </div>
              <span className="text-[10px] font-extrabold text-primary bg-fwd-orange-tint px-2.5 py-1 rounded-full border border-primary/10 flex items-center gap-1">
                <Users className="w-3.5 h-3.5" />
                Live Forum
              </span>
            </div>

            {/* Disqus Discussion Embed */}
            <div className="pt-2 min-h-[400px]">
              <DiscussionEmbed shortname={disqusShortname} config={disqusConfig} />
            </div>
          </div>
        </div>

        {/* Sidebar Information & Rules */}
        <div className="space-y-6">
          {/* Trending Topics Widget */}
          <div className="bg-white p-6 rounded-2xl border border-outline-variant/60 shadow-sm space-y-4">
            <h4 className="font-extrabold text-sm text-on-surface flex items-center gap-2">
              <Sparkles className="w-4.5 h-4.5 text-primary" />
              Trending Discussions
            </h4>
            <div className="space-y-3">
              {trendingTopics.map((topic, i) => (
                <div key={i} className="p-3 bg-surface hover:bg-fwd-orange-tint/20 rounded-xl border border-outline-variant/30 transition-all cursor-pointer group">
                  <span className="text-[9px] font-extrabold text-primary uppercase tracking-wider bg-fwd-orange-tint px-2 py-0.5 rounded-md border border-primary/5">
                    {topic.tag}
                  </span>
                  <h5 className="font-bold text-xs text-on-surface mt-1.5 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                    {topic.title}
                  </h5>
                  <div className="flex justify-between items-center text-[10px] text-on-surface-variant mt-2.5">
                    <span>By {topic.author}</span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="w-3 h-3 text-outline" /> {topic.replies} replies
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Guidelines & Safety */}
          <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/50 space-y-4">
            <h4 className="font-bold text-xs text-on-surface uppercase tracking-wider flex items-center gap-1.5">
              <ShieldAlert className="w-4.5 h-4.5 text-amber-500 shrink-0" />
              Community Guidelines
            </h4>
            <ul className="space-y-2.5 text-xs text-on-surface-variant leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="font-bold text-primary shrink-0">1.</span>
                <span><strong>Be respectful & constructive:</strong> Support other members and help build a positive and friendly environment.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-primary shrink-0">2.</span>
                <span><strong>No personal details:</strong> For privacy, never post policy numbers, passwords, phone numbers, or credit card info.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-primary shrink-0">3.</span>
                <span><strong>Not financial advice:</strong> Opinions shared in this forum represent individual member experiences, not formal financial advisory.</span>
              </li>
            </ul>
          </div>

          {/* Need immediate support? */}
          <div className="p-5 bg-fwd-orange-tint/40 rounded-2xl border border-primary-container/10 flex items-center gap-3.5">
            <HeartHandshake className="w-9 h-9 text-primary-container shrink-0" />
            <div className="space-y-0.5">
              <h5 className="font-extrabold text-xs text-on-surface">Need help with a policy?</h5>
              <p className="text-[10px] text-on-surface-variant leading-relaxed">Our support advisors and live chatbot, Faith, are available 24/7 to resolve questions.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
