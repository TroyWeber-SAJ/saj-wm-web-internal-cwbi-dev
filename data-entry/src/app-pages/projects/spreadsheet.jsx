import { useState, useEffect } from "react";
import {
  useAuth,
  CWMSForm,
  CWMSSpreadsheet,
} from "@usace-watermanagement/groundwork-water";
import { Field, Label, Input } from "@usace/groundwork";
import "react-toastify/dist/ReactToastify.css";

import { ToastContainer, toast } from "react-toastify";

const officeCode = import.meta.env.VITE_OFFICE_CODE;
const cdaUrl = import.meta.env.VITE_CDA_API;

// timeOffsets returns array of offsets in seconds
function timeOffsets(rows, intervalMin) {
  const result = [];
  const stepSeconds = intervalMin * 60;

  for (let i = 0; i < rows; i++) {
    result.push(i * stepSeconds);
  }

  return result;
}

export default function Spreadsheet({ project, columns }) {
  const minHour = 1;
  const maxHour = 12;
  const [rows, setRows] = useState(minHour);

  const auth = useAuth();

  useEffect(() => {
    if (!project) return;
    document.title = `Project: ${project.text}`;
  }, [project]); // runs again when :project changes

  const buildOverrides = (rows, cols, maxHr) => {
    const result = [];

    // making hours and columns requied and all others readonly
    // first row is 0 and first column is 0
    for (let row = 0; row < maxHr; row++) {
      for (let colIndex = 0; colIndex <= cols.length; colIndex++) {
        const key = `${row}_${colIndex + 1}`;
        if (row <= rows) {
          result[key] = { required: true };
        } else {
          result[key] = { readonly: true, required: false };
        }
      }
    }

    return result;
  };

  // building default data for projects with hatchery flows, Wolf Creek and Dale Hollow
  const buildDefaultValues = (rows, cols) => {
    const result = Array.from({ length: rows }, () =>
      cols.map((col) => ("placeholder" in col ? col.placeholder : "")),
    );
    return result;
  };

  const colOverrides = buildOverrides(rows, columns, maxHour);
  const defaultVals = buildDefaultValues(rows, columns);

  const handleInputChange = (e) => {
    const val = e.target.value;
    if (val > maxHour) {
      toast(`Maximum allowable hour inupt is ${maxHour}`);
    } else if (val < minHour) {
      toast(`Minimum allowable hour inupt is ${minHour}`);
    } else {
      setRows(e.target.value);
    }
  };

  // *** THIS SECTION HANDLES TESTING THE SUBMITTED DATA ***
  // const [submittedData, setSubmittedData] = useState(null);
  // const handleSubmit = (formData) => {
  //   console.log("Form data:", formData);
  //   // Custom validation
  //   if (!formData[0]?.values?.length) {
  //     alert("Please enter at least one value");
  //     return;
  //   }
  //   // Custom processing
  //   const processedData = formData.map((item) => ({
  //     ...item,
  //     timestamp: new Date().toISOString(),
  //     user: "current-user",
  //   }));
  //   // Send to custom endpoint or process locally
  //   setSubmittedData(processedData);
  //   // Optionally still send to CWMS by not preventing default
  // };
  // const handleReset = () => {
  //   console.log("Form was reset");
  //   setSubmittedData(null);
  // };
  // console.log(submittedData);

  return (
    <>
      <div className='mb-3'>
        <Field>
          <Label>Number of Hours (max: {maxHour})</Label>
          <Input
            name='hourInput'
            type='number'
            min={minHour}
            max={maxHour}
            step={1}
            value={rows}
            onChange={(e) => {
              handleInputChange(e);
            }}
          />
          <ToastContainer
            position='top-right'
            autoClose={3000} // close after 2 seconds
            hideProgressBar={false}
            newestOnTop
            closeOnClick={false} // click does NOT control closing
            pauseOnHover={false} // hovering will NOT pause timer
            pauseOnFocusLoss={false} // tab change will NOT pause timer
          />
        </Field>
      </div>
      <CWMSForm
        key={project.id}
        office={officeCode}
        cdaUrl={cdaUrl}
        // onSubmit={handleSubmit}
        // onReset={handleReset}
        // resetText='Clear Form'
        resetOnSubmit={false}
        showCalendar={true}
        calendarInterval='hour'
        calendarSnapTo='previous'
        unit='EN'
        showButtons={auth.isAuth}
      >
        <CWMSSpreadsheet
          key={`${project.id}-${rows}`}
          columns={columns}
          timeoffsets={timeOffsets(rows, 60)}
          rows={rows}
          defaultData={defaultVals}
          showRowNumbers={false}
          showColumnHeaders={true}
          showTimestamps={true}
          cellOverrides={colOverrides}
          AllowMissingData={false}
        />
      </CWMSForm>
    </>
  );
}
