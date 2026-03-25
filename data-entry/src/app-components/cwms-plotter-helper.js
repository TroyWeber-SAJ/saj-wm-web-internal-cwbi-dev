/**
 * @typedef {object} timeSeries
 * @property {string} id
 * @property {traceOptions} traceOptions
 */

/**
 * @typedef {object} locationLevels
 * @property {string} id
 * @property {string} units
 * @property {number} precision
 * @property {traceOptions} traceOptions
 */

/**
 * @typedef {object} traceOptions
 * @property {string} name
 * @property {string} mode
 * @property {string} type
 * @property {string} yaxis
 */

// CwmsTimeseriesTraceData
const CwmsTimeseriesTraceData = (ts, re_ts) => {
  return ts.flatMap((item, index) => {
    let lineShape = { shape: "linear" };
    if (
      item.units !== "ft" ||
      item.type === "sluice" ||
      item.type === "valve"
    ) {
      lineShape = { shape: "hv" };
    }

    const traces = [];
    const traceData = {
      id: item.tsid.replace("man-raw", "man-rev"),
      traceOptions: {
        name: `${item.label}.revised (${item.units})`,
        mode: "lines",
        type: "scatter",
        line: lineShape,
        yaxis: `y${index + 1}`,
      },
    };

    traces.push(traceData);

    // find the redundant gage(s)
    const redundantLabel = re_ts.find((i) => i.label === item.label) || null;
    const redundantTsid = redundantLabel ? redundantLabel : null;
    if (redundantTsid) {
      traces.push({
        ...traceData,
        id: redundantTsid.tsid,
        traceOptions: {
          ...traceData.traceOptions,
          name: `${item.label}.redundant (${item.units})`,
        },
      });
    }

    return traces;
  });
};

// CwmsLocationLevelsTraceData
const CwmsLocationLevelsTraceData = (lls) => {
  return lls.map((m) => {
    const parts = m.id.split(".");
    const name = parts[parts.length - 1];
    return {
      id: m.id,
      units: m.units,
      traceOptions: {
        name: name,
        mode: "lines",
        type: "scatter",
        line: m.line,
        yaxis: "y1",
        visible: "legendonly",
      },
    };
  });
};

// CwmsTimeseriesTraces
const CwmsTimeseriesTraces = (ts, re_ts, ll, code) => {
  const officeTs = ts[`${code}`] || [];
  const officeRe = re_ts[`${code}`] || [];
  const officeLl = ll[`${code}`] || [];

  const plotLL = [];

  const plotTS = officeTs.map((item) => {
    const subTraces = [];
    let lineShape = { shape: "linear" };
    if (
      item.units !== "ft" ||
      item.type === "sluice" ||
      item.type === "valve"
    ) {
      lineShape = { shape: "hv" };
    }

    const traceData = {
      id: item.tsid.replace("man-raw", "man-rev"),
      precision: item.precision,
      traceOptions: {
        name: `${item.label}.revised (${item.units})`,
        mode: "lines",
        type: "scatter",
        line: lineShape,
        yaxis: "y1",
      },
    };

    subTraces.push(traceData);

    // find the redundant gage(s)
    const redundantLabel = officeRe.find((i) => i.label === item.label) || null;
    const redundantTsid = redundantLabel ? redundantLabel : null;
    if (redundantTsid) {
      subTraces.push({
        ...traceData,
        id: redundantTsid.tsid,
        traceOptions: {
          ...traceData.traceOptions,
          name: `${item.label}.redundant (${item.units})`,
        },
      });
    }

    // find the location levels
    const locationLevel =
      officeLl.filter((o) => o.level === item.label) || null;
    if (locationLevel) {
      const locLevels = locationLevel.map((ll) => {
        const parts = ll.id.split(".");
        const name = parts[parts.length - 1];

        return {
          id: ll.id,
          units: ll.units,
          traceOptions: {
            name: name,
            mode: "lines",
            type: "scatter",
            line: ll.line,
            yaxis: "y1",
            visible: "legendonly",
          },
        };
      });
      plotLL.push(locLevels);
    }

    return subTraces;
  });

  return { plotTimeseries: plotTS, plotLocationLevels: plotLL };
};

export {
  CwmsTimeseriesTraceData,
  CwmsLocationLevelsTraceData,
  CwmsTimeseriesTraces,
};
