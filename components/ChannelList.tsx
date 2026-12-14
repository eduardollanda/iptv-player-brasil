"use client";

import { Channel } from "@/lib/types";

interface ChannelListProps {
  channels: Channel[];
  activeId?: string;
  onSelect: (channel: Channel) => void;
}

export default function ChannelList({ channels, activeId, onSelect }: ChannelListProps) {
  if (channels.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center text-sm text-white/50">
        Nenhum canal encontrado com este filtro.
      </div>
    );
  }

  return (
    <div className="grid max-h-[70vh] gap-2 overflow-y-auto pr-1 sm:grid-cols-2 xl:grid-cols-3">
      {channels.map((channel) => {
        const active = channel.id === activeId;
        return (
          <button
            key={channel.id}
            type="button"
            onClick={() => onSelect(channel)}
            className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${
              active
                ? "border-emerald-400/60 bg-emerald-400/10"
                : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10"
            }`}
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-black/40">
              {channel.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={channel.logo}
                  alt=""
                  className="h-full w-full object-contain p-1"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <span className="text-xs text-white/40">TV</span>
              )}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">{channel.name}</p>
              <p className="truncate text-xs text-white/45">{channel.group}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
