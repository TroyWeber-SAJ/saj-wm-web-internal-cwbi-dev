import { useConnect } from "redux-bundler-hook";
import {
  Container,
  Sidebar,
  UsaceBox,
  Accordion,
  Breadcrumbs,
  BreadcrumbItem,
} from "@usace/groundwork";
import Spreadsheet from "./spreadsheet";
import SluiceValve from "./sluice-valve";
import CwmsPlotter from "../../app-components/cwms-plotter";
import CwmsTabulate from "../../app-components/cwms-tabulate";
import links from "../../project-meta";
import projectTimeseries from "../../project-timeseries";
import projectRedudants from "../../project-ts-redundant";
import projectLocLevels from "../../project-location-levels";

import { CwmsTimeseriesTraces } from "../../app-components/cwms-plotter-helper";

const currentPath = document.location.pathname;

const officeCode = import.meta.env.VITE_OFFICE_CODE;
const baseUrl = import.meta.env.BASE_URL;

export default function Projects() {
  const { routeParams } = useConnect("selectRouteParams");
  const projectCode = `${routeParams.project}`;

  const projectProps = links
    .flatMap((p) => p.children)
    .find((child) => child.id === projectCode);

  const timeseries = projectTimeseries[`${projectCode}`] || [];

  // table and plotter props
  const tableProps = {};
  tableProps.office = officeCode;
  tableProps.missingString = "----";
  tableProps.sortAscending = false;

  const plotterProps = {};
  plotterProps.office = officeCode;
  plotterProps.unit = "EN";
  if (projectProps.id === "mar") {
    plotterProps.subtractUnit = "months";
    plotterProps.subtractNumber = 24;
    tableProps.subtractUnit = "months";
    tableProps.subtractNumber = 24;
  } else {
    plotterProps.subtractUnit = "hours";
    plotterProps.subtractNumber = 36;
    tableProps.subtractUnit = "hours";
    tableProps.subtractNumber = 36;
  }

  const cwmsTraces = CwmsTimeseriesTraces(
    projectTimeseries,
    projectRedudants,
    projectLocLevels,
    projectCode,
  );

  return (
    <>
      <Container>
        <Breadcrumbs baseUrl={baseUrl}>
          <BreadcrumbItem
            href={`${baseUrl}/projects/${projectCode}`}
            text={projectProps.text}
          />
        </Breadcrumbs>

        <div className='md:grid grid-cols-12 gap-6'>
          <div className='md:block md:col-span-2'>
            <Sidebar
              title='Projects'
              selectedPath={currentPath}
              sidebarLinks={links}
              enablePopout={false}
              //   popoutDirection='right'
            />
          </div>
          <div className='col-span-12 md:col-span-10'>
            <UsaceBox title={projectProps.text}>
              {projectProps.id === "mar" ? (
                <div className='flex flex-col gap-4'>
                  <SluiceValve
                    project={projectProps}
                    columns={timeseries.filter(
                      (item) => item.type === "sluice",
                    )}
                  />
                  <SluiceValve
                    project={projectProps}
                    columns={timeseries.filter((item) => item.type === "valve")}
                  />
                </div>
              ) : (
                <Spreadsheet project={projectProps} columns={timeseries} />
              )}
            </UsaceBox>
            <UsaceBox title='Plots and Tables'>
              {cwmsTraces.plotTimeseries.map((td, idx) => {
                const pltProps = { ...plotterProps };
                pltProps.timeSeries = td;
                pltProps.locationLevels = cwmsTraces.plotLocationLevels[idx];
                // table parameter properties
                const tblProps = { ...tableProps };
                tblProps.timeseriesParams = td.map((trace) => {
                  return {
                    tsid: trace.id,
                    header: trace.traceOptions?.name ?? "",
                  };
                });
                const tableHeading = tblProps.timeseriesParams
                  .map((o) => o.header)
                  .join(" | ");

                return (
                  <div key={`${projectCode}.${idx}`}>
                    <div className='p-2 mb-3 w-full'>
                      <Accordion
                        heading={`Plot: ${tableHeading}`}
                        defaultOpen={true}
                      >
                        <CwmsPlotter props={pltProps} />
                      </Accordion>
                    </div>
                    <div className='p-2 mb-3 w-full'>
                      <Accordion heading={`Tabular Data: ${tableHeading}`}>
                        <CwmsTabulate props={tblProps} />
                      </Accordion>
                    </div>
                  </div>
                );
              })}
            </UsaceBox>
          </div>
        </div>
      </Container>
    </>
  );
}
