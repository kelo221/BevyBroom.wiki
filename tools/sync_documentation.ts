/**
 * Copies the editor's user guides (documentation/*.md) into wiki pages.
 *
 * Usage, from the wiki folder:
 *   bun tools/sync_documentation.ts [path to AiWorldEd/documentation]
 *
 * Page names come from the file names (game_preview.md becomes Game-Preview).
 * Links between guides become wiki links, images point at the repository's
 * master branch, and other relative links point at the file on GitHub.
 * documentation/README.md is skipped because Home.md replaces it.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const REPOSITORY_URL = 'https://github.com/kelo221/BevyBroom';
const RAW_URL = 'https://raw.githubusercontent.com/kelo221/BevyBroom/master/documentation';
const WIKI_DIRECTORY = resolve(import.meta.dir, '..');
const DOCUMENTATION_DIRECTORY = resolve(process.argv[2] ?? join(WIKI_DIRECTORY, '..', 'AiWorldEd', 'documentation'));
const WORD_SPELLINGS: Record<string, string> = { csg: 'CSG', uvs: 'UVs', mcp: 'MCP' };
const LOWERCASE_WORDS = new Set(['and', 'of', 'the', 'to', 'in']);

/**
 * Returns the wiki page name of a guide file.
 *
 * @param fileName Guide file name, for example game_preview.md.
 * @returns Page name, for example Game-Preview.
 */
function pageNameOf(fileName: string): string {
  const words = fileName.replace(/\.md$/, '').split('_');
  return words
    .map((word, index) => WORD_SPELLINGS[word] ?? (index > 0 && LOWERCASE_WORDS.has(word) ? word : word[0]?.toUpperCase() + word.slice(1)))
    .join('-');
}

/**
 * Rewrites one Markdown link target for the wiki.
 *
 * @param target Link target as written in the guide.
 * @param isImage Whether the link is an image.
 * @returns The target to use in the wiki page.
 */
function linkTargetRewrite(target: string, isImage: boolean): string {
  if (/^(https?:|mailto:|#)/.test(target)) {
    return target;
  }
  if (isImage) {
    return `${RAW_URL}/${target}`;
  }
  const guideLink = /^([a-z0-9_]+\.md)(#.*)?$/.exec(target);
  if (guideLink?.[1]) {
    return pageNameOf(guideLink[1]) + (guideLink[2] ?? '');
  }
  return `${REPOSITORY_URL}/blob/master/documentation/${target}`;
}

/**
 * Converts a guide's Markdown into wiki Markdown.
 *
 * @param markdown Guide text.
 * @returns Wiki page text.
 */
function guideConvert(markdown: string): string {
  return markdown.replace(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g, (_match, bang: string, text: string, target: string) => {
    return `${bang}[${text}](${linkTargetRewrite(target, bang === '!')})`;
  });
}

const guideFiles = readdirSync(DOCUMENTATION_DIRECTORY).filter((name) => name.endsWith('.md') && name !== 'README.md');
for (const fileName of guideFiles) {
  const markdown = readFileSync(join(DOCUMENTATION_DIRECTORY, fileName), 'utf8');
  const pageName = pageNameOf(fileName);
  writeFileSync(join(WIKI_DIRECTORY, `${pageName}.md`), guideConvert(markdown));
  console.log(`${fileName} -> ${pageName}`);
}
