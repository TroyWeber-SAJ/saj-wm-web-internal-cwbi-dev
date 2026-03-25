import { composeBundles, createUrlBundle } from "redux-bundler";
import routeBundle from "./route-bundle";
import routeUtilBundle from "./route-utility-bundle"

export default composeBundles(createUrlBundle(), routeBundle, routeUtilBundle);
