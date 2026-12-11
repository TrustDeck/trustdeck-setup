import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { userSidebar } from '../sidebar.mjs';

// Group labels of the user sidebar in all languages.
const userGroups = new Set(
  userSidebar.flatMap((group) => [group.label, ...Object.values(group.translations ?? {})]),
);

export const isUserDocs = (pathname: string) => /\/user(\/|$)/.test(pathname);

type Entry = {
  type: 'link' | 'group';
  label: string;
  href?: string;
  isCurrent?: boolean;
  collapsed?: boolean;
  entries?: Entry[];
};

const containsCurrent = (e: Entry): boolean =>
  e.type === 'link' ? !!e.isCurrent : (e.entries ?? []).some(containsCurrent);

// Shows only the sidebar of the docs set the page belongs to. Top-level groups are
// always open (they render as section labels); nested groups, i.e. the API
// resources, open only if they contain the current page.
export const onRequest = defineRouteMiddleware(({ locals, url }) => {
  const route = locals.starlightRoute;
  const user = isUserDocs(url.pathname);
  route.sidebar = route.sidebar.filter((e) => e.type !== 'group' || userGroups.has(e.label) === user);

  // The API reference exists only in English, so its links never get a language prefix.
  const toEnglishReference = (entries: Entry[]) => {
    for (const e of entries) {
      if (e.href && route.locale) e.href = e.href.replace(`/${route.locale}/rest-api/reference/`, '/rest-api/reference/');
      toEnglishReference(e.entries ?? []);
    }
  };
  toEnglishReference(route.sidebar as Entry[]);

  const collapse = (entries: Entry[]) => {
    for (const e of entries.filter((e) => e.type === 'group')) {
      e.collapsed = !containsCurrent(e);
      collapse(e.entries ?? []);
    }
  };
  for (const top of route.sidebar as Entry[]) {
    if (top.type !== 'group') continue;
    top.collapsed = false;
    collapse(top.entries ?? []);
  }
});
