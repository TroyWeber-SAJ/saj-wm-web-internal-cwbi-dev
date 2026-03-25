import { useEffect, useState } from "react";
import { useConnect } from "redux-bundler-hook";
import { SiteWrapper, Skeleton } from "@usace/groundwork";
import "@usace/groundwork/dist/groundwork.css";
import { getNavHelper } from "internal-nav-helper";
import { useAuth } from "@usace-watermanagement/groundwork-water";
import { useQuery } from "@tanstack/react-query";
import UserButton from "./app-components/user-button";
import RefreshButton from "./app-components/refresh-button";

import links from "./project-meta";

const baseUrl = import.meta.env.VITE_BASE_URL;
links.push({ id: "help", text: "Help", href: `${baseUrl}/help` });

const cdaApi = import.meta.env.VITE_CDA_API;
// window.cdaApi = cdaApi;

export default function App() {
  const { route: Route, doUpdateUrlWithBase } = useConnect(
    "selectRoute",
    "doUpdateUrlWithBase",
  );

  // use auth
  const auth = useAuth();
  console.log(auth);

  const [username, setUsername] = useState("");

  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["cda-user", auth.isAuth],
    queryFn: async () => {
      const res = await fetch(`${cdaApi}/user/profile`, {
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      return res.json();
    },
    enabled: auth.isAuth && !auth.isLoading && auth.token && !!cdaApi,
  });

  useEffect(() => {
    if (!data) return;
    if (data) {
      const parts = (data?.email ?? "").split("@"); // split the email
      const name = parts[0] || ""; // get the name from the parts
      setUsername(name);
    }
  }, [data]);

  useEffect(() => {
    if (!auth) return; // if {} then return
    // if not auth set username empty
    if (!auth.isAuth) {
      setUsername("");
    }
  }, [auth]);

  return (
    <>
      <div
        onClick={getNavHelper((url) => {
          doUpdateUrlWithBase(url);
        })}
      >
        <SiteWrapper
          // fluidNav={true}
          links={links}
          navRight={
            <>
              {isLoading && <Skeleton type='value' />}

              <UserButton auth={auth} username={username} />
              <RefreshButton refetch={refetch} isFetching={isFetching} />
            </>
          }
          msgBanner={null}
          subtitle={`${__OFFICE_CODE__.toUpperCase()} ${__PKG_NAME__.toUpperCase()} v${__PKG_VERSION__}`}
          missionText='The Water Management Section operates the reservoir system in the Cumberland River Basin for flood risk management, navigation, hydropower, water supply, water quality, fish and wildlife, and recreation benefits to the region and the nation. We schedule reservoir releases based on anticipated river and stream responses to observed rainfall events while preparing for additional forecasted rainfall. We design, operate, and maintain databases for hydrological, meteorological, reservoir, water quality, and biological data. We create hydrologic, reservoir, hydraulic, consequence, and water quality computer models for real-time Water Management operations and to study system-wide and environmental impacts of proposed changes to reservoir operations and components.'
          aboutText='This is the official public website of Nashville District Water Management, U.S. Army Corps of Engineers.'
          armyLogo={true}
          army250Logo={true}
          showWarning={true}
        >
          <Route />
        </SiteWrapper>
      </div>
    </>
  );
}
