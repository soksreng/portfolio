export function buildMailto(opts: {
  to: string;
  name: string;
  from: string;
  message: string;
}): string {
  const subject = encodeURIComponent(
    `Portfolio message from ${opts.name || "someone"}`
  );
  const body = encodeURIComponent(
    `From: ${opts.name}\nEmail: ${opts.from}\n\n${opts.message}`
  );
  return `mailto:${opts.to}?subject=${subject}&body=${body}`;
}
