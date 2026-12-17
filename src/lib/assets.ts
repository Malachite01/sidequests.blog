// Prefix the path with the site base (/ locally, /sidequests.blog/ in prod)
export const asset = (path: string) =>
  /^(https?:)?\/\//.test(path)
    ? path
    : import.meta.env.BASE_URL + path.replace(/^\//, "");