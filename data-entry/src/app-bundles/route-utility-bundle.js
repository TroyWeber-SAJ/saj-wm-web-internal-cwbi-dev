import { createSelector } from "redux-bundler";

const baseUrl = import.meta.env.BASE_URL;

export default {
  name: "routeUtility",
  doUpdateUrlWithBase:
    (url) =>
    ({ store }) => {
      const fullUrl = `${baseUrl}/${url}`;
      // console.log(`fullUrl: ${fullUrl}`);

      const rawUrl = url.includes(baseUrl) ? url : fullUrl;
      // console.log(`rawUrl: ${rawUrl}`);

      // remove trailing slash incase of //
      const newUrl = rawUrl.endsWith("/") ? rawUrl.slice(0, -1) : rawUrl;

      // console.log(`newUrl: ${newUrl}`);
      store.doUpdateUrl(newUrl);
    },
  selectPathnameMinusBase: createSelector("selectPathname", (pathname) => {
    const parts = pathname.split("/");
    parts.splice(1, 1);
    return parts.join("/");
  }),
};
