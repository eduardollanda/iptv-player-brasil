import { Channel } from "./types";

function attr(line: string, name: string): string | undefined {
  const match = line.match(new RegExp(`${name}="([^"]*)"`, "i"));
  return match?.[1] || undefined;
}

export function parseM3U(content: string): Channel[] {
  const lines = content.split(/\r?\n/);
  const channels: Channel[] = [];
  let pending: Partial<Channel> | null = null;
  let referrer: string | undefined;

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;

    if (line.startsWith("#EXTVLCOPT:http-referrer=")) {
      referrer = line.replace("#EXTVLCOPT:http-referrer=", "").trim();
      continue;
    }

    if (line.startsWith("#EXTINF:")) {
      const name = line.split(",").slice(1).join(",").trim() || "Canal";
      pending = {
        name,
        logo: attr(line, "tvg-logo"),
        group: (attr(line, "group-title") || "Outros").split(";")[0].trim() || "Outros",
        tvgId: attr(line, "tvg-id"),
        referrer: attr(line, "http-referrer") || referrer,
      };
      referrer = undefined;
      continue;
    }

    if (line.startsWith("#")) continue;

    if (pending?.name) {
      const idBase = pending.tvgId || pending.name;
      channels.push({
        id: `${idBase}-${channels.length}`,
        name: pending.name,
        url: line,
        logo: pending.logo,
        group: pending.group || "Outros",
        tvgId: pending.tvgId,
        referrer: pending.referrer,
      });
      pending = null;
    }
  }

  return channels;
}

export function groupChannels(channels: Channel[]): Record<string, Channel[]> {
  return channels.reduce<Record<string, Channel[]>>((acc, channel) => {
    const key = channel.group || "Outros";
    if (!acc[key]) acc[key] = [];
    acc[key].push(channel);
    return acc;
  }, {});
}
