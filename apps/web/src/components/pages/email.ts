/** Longer mailto: links are cut off or ignored. The short limit is a Windows one. */
export const MAX_LINK_WINDOWS = 1900;
export const MAX_LINK = 8000;

/** The email body: one labelled block per answered question, then the name. CRLF, as mailto: wants. */
export function composeBody(answers: { label: string; value: string }[], name: string) {
  const blocks = answers
    .filter((answer) => answer.value.trim())
    .map((answer) => `${answer.label}:\n${answer.value.trim()}`);
  if (name.trim()) blocks.push(name.trim());
  return blocks.join("\n\n").replace(/\r\n?|\n/g, "\r\n");
}

export function composeMailto(to: string, subject: string, body: string, limit: number) {
  // toWellFormed: half an emoji from a bad paste would make encodeURIComponent throw.
  const encode = (text: string) => encodeURIComponent(text.toWellFormed());
  const href = `mailto:${to}?subject=${encode(subject)}&body=${encode(body)}`;
  return { href, tooLong: href.length > limit };
}
