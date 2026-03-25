import { createRouteBundle } from "redux-bundler";
import Home from "../app-pages/home";
import Help from "../app-pages/help";
import NotFound from "../app-pages/404";

import Projects from "../app-pages/projects"

const base = import.meta.env.BASE_URL;

export default createRouteBundle({
  [`${base}`]: Home,
  [`${base}/`]: Home,
  [`${base}/help`]: Help,
  [`${base}/projects`]: Home,
  [`${base}/projects/:project`]: Projects,
  [`${base}/*`]: NotFound,
});
