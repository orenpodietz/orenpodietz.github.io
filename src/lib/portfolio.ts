import { getCollection } from 'astro:content';

export const email = 'orenpodietz2027@gmail.com';

export const linkedin = 'https://www.linkedin.com/in/oren-podietz-0077743a3/';

export function url(path: string) {
  if (/^https?:\/\//i.test(path)) return path;
  return import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\/+/, '');
}

export function projectUrl(id: string) {
  return url('projects/' + id + '/');
}

export async function getProjects() {
  return (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}
