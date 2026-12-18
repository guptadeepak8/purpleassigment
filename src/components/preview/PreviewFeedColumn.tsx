"use client";

import React, { useState } from "react";
import { Image as ImageIcon, Pin } from "lucide-react";
import { SAMPLE_POSTS } from "@/data/mockData";

interface PreviewFeedColumnProps {
  previewTab: "home" | "exclusive";
}

const POST_FILTERS = [
  { id: "all", label: "All" },
  { id: "members", label: "Members Only" },
  { id: "public", label: "Public" },
] as const;

export function PreviewFeedColumn({ previewTab }: PreviewFeedColumnProps) {
  const [postFilter, setPostFilter] = useState<"all" | "members" | "public">(
    "all"
  );

  const filteredPosts = SAMPLE_POSTS.filter((post) => {
    if (previewTab === "exclusive") return post.visibility === "members";
    if (postFilter === "all") return true;
    return post.visibility === postFilter;
  });

  return (
    <div className="min-w-0">
      <div
        className="flex items-center gap-1.5 mb-2.5"
        role="group"
        aria-label="Filter preview posts"
      >
        {POST_FILTERS.map((filter) => {
          const active = postFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={active}
              onClick={() => setPostFilter(filter.id)}
              className={`rounded-full px-2.5 py-1 text-[9.5px] font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-[#16151A] text-white"
                  : "bg-white border border-[#E4E4E7] text-[#52525B] hover:bg-[#F4F4F5]"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <p className="text-[10px] font-semibold text-[#16151A] mb-2">Recent</p>

      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <article key={post.id} className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-[9px] text-[#71717A]">
              {post.pinned && (
                <span className="inline-flex items-center gap-0.5 text-[#52525B]">
                  <Pin className="w-2.5 h-2.5" aria-hidden="true" />
                  Pinned
                </span>
              )}
              <span>{post.timeAgo}</span>
            </div>

            {post.type === "gallery" ? (
              <>
                <div className="grid grid-cols-[1.55fr_1fr] gap-1 rounded-[8px] overflow-hidden">
                  <div className="bg-[#CBCBC8] min-h-[126px] flex items-center justify-center text-[#71717A]">
                    <ImageIcon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="grid grid-rows-2 gap-1">
                    <div className="bg-[#CBCBC8] flex items-center justify-center text-[#71717A]">
                      <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                    {post.extraCount ? (
                      <div className="grid grid-cols-2 gap-1">
                        <div className="bg-[#CBCBC8] flex items-center justify-center text-[#71717A]">
                          <ImageIcon className="w-3 h-3" aria-hidden="true" />
                        </div>
                        <div className="bg-[#3B3B40] flex items-center justify-center text-[11px] font-semibold text-white">
                          +{post.extraCount}
                        </div>
                      </div>
                    ) : (
                      <div className="bg-[#CBCBC8] flex items-center justify-center text-[#71717A]">
                        <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                      </div>
                    )}
                  </div>
                </div>
                <p className="text-[10px] font-medium text-[#16151A]">
                  {post.caption}
                </p>
              </>
            ) : (
              <div className="text-[10px] leading-[1.45] text-[#27272A]">
                <p>{post.caption}</p>
                <span className="inline-block mt-0.5 font-semibold text-[#16151A]">
                  see more
                </span>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
