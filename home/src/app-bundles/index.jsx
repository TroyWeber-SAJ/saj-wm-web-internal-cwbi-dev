import { composeBundles, createUrlBundle } from "redux-bundler";
import routeBundle from "./route-bundle";

const Bundles = composeBundles(createUrlBundle, routeBundle);

export default Bundles;
