/**
 * @typedef {object} timeseriesParams
 * @property {string} tsid          // required
 * @property {string} header        // required
 * @property {number} precision     // required
 * @property {number} [offset]      // optional
 */

const CwmsTableTimeSeriesParams = (ts, re_ts, code) => {
  const officeTs = ts[`${code}`] || [];
  const officeRe = re_ts[`${code}`] || [];

  return officeTs.map((item) => {
    const subTraces = [];

    const tsParam = {
      tsid: item.tsid.replace("man-raw", "man-rev"),
      header: `${item.label}.revised (${item.units})`,
      precision: item.precision,
    };

    subTraces.push(tsParam);

    // find the redundant gage(s)
    const redundantLabel = officeRe.find((i) => i.label === item.label) || null;
    const redundantTsid = redundantLabel ? redundantLabel : null;
    if (redundantTsid) {
      subTraces.push({
        ...tsParam,
        tsid: redundantTsid.tsid,
        header: `${item.label}.redundant (${item.units})`,
      });
    }

    return subTraces;
  });
};

const CwmsPlotTraceToTableParams = (traces) => {
  return traces.map((trace) => {
    return {
      tsid: trace.id,
      header: trace.traceOptions?.name ?? "",
      precision: trace.precision,
    };
  });
};

export { CwmsTableTimeSeriesParams, CwmsPlotTraceToTableParams };
