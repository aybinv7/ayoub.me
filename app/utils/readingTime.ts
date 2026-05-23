type ContentNode = {
  children?: ContentNode[];
  type?: string;
  value?: string;
};

const collectWords = (node: ContentNode | undefined): string => {
  if (!node) {
    return "";
  }

  const own = typeof node.value === "string" ? node.value : "";
  const childText = node.children?.map((child) => collectWords(child)).join(" ") ?? "";

  return `${own} ${childText}`;
};

export const getReadingTime = (body: ContentNode | undefined) => {
  const words = collectWords(body).trim().split(/\s+/).filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 220));
};
