import { promises as fs } from "node:fs";
import path from "node:path";

export const pageSlugs = [
  "home",
  "about",
  "method",
  "session",
  "faq",
  "course",
  "contact",
] as const;

export type PageSlug = (typeof pageSlugs)[number];

export type EditableImage = string;

export type ContentSection = {
  id: string;
  title: string;
  body: string;
  images: EditableImage[];
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type FAQGroup = {
  category: string;
  items: FAQItem[];
};

export type PageContent = {
  slug: PageSlug;
  title: string;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  sections: ContentSection[];
  cta?: {
    title: string;
    text: string;
    label: string;
    href: string;
  };
  faqGroups?: FAQGroup[];
};

const contentDir = path.join(process.cwd(), "content");

export function isPageSlug(value: string): value is PageSlug {
  return pageSlugs.includes(value as PageSlug);
}

export async function getPageContent(slug: PageSlug): Promise<PageContent> {
  const file = path.join(contentDir, `${slug}.json`);
  const content = await fs.readFile(file, "utf8");
  return JSON.parse(content) as PageContent;
}

export async function savePageContent(
  slug: PageSlug,
  content: PageContent,
): Promise<void> {
  const file = path.join(contentDir, `${slug}.json`);
  await fs.mkdir(contentDir, { recursive: true });
  await keepLastVersions(slug);
  await fs.writeFile(file, `${JSON.stringify(content, null, 2)}\n`, "utf8");
}

async function keepLastVersions(slug: PageSlug) {
  const file = path.join(contentDir, `${slug}.json`);
  const versionsDir = path.join(contentDir, ".versions");

  try {
    const current = await fs.readFile(file, "utf8");
    await fs.mkdir(versionsDir, { recursive: true });
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    await fs.writeFile(path.join(versionsDir, `${slug}-${stamp}.json`), current);

    const versions = (await fs.readdir(versionsDir))
      .filter((name) => name.startsWith(`${slug}-`))
      .sort()
      .reverse();

    await Promise.all(
      versions.slice(3).map((name) => fs.unlink(path.join(versionsDir, name))),
    );
  } catch {
    // No previous version yet.
  }
}
