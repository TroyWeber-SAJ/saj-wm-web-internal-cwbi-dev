import { SiteWrapper } from "@usace/groundwork";
import "@usace/groundwork/dist/groundwork.css";
import { getNavHelper } from "internal-nav-helper";
import { useConnect } from "redux-bundler-hook";

import links from "./helpers/app-suite";

function App() {
  const { route: Route, doUpdateUrl } = useConnect(
    "selectRoute",
    "doUpdateUrl",
  );
  return (
    <>
      <div onClick={getNavHelper(doUpdateUrl)}>
        <SiteWrapper links={links}>
          <Route />
        </SiteWrapper>
      </div>
    </>
  );
}

export default App;
