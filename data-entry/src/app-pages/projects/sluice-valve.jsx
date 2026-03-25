import { useEffect } from "react";
import {
  useAuth,
  CWMSForm,
  CWMSInputTable,
} from "@usace-watermanagement/groundwork-water";
import { Divider } from "@usace/groundwork";
import "react-toastify/dist/ReactToastify.css";

const officeCode = import.meta.env.VITE_OFFICE_CODE;
const cdaUrl = import.meta.env.VITE_CDA_API;

export default function SluiceValve({ project, columns }) {
  const auth = useAuth();

  const divideText = columns.find((t) => t.type)?.type.toTitleCase() + "s";

  useEffect(() => {
    if (!project) return;
    document.title = `Project: ${project.text}`;
  }, [project]); // runs again when :project changes

  // *** THIS SECTION HANDLES TESTING THE SUBMITTED DATA ***
  //   const [submittedData, setSubmittedData] = useState(null);
  //   const handleSubmit = (formData) => {
  //     console.log("Form data:", formData);
  //     // Custom validation
  //     if (!formData[0]?.values?.length) {
  //       alert("Please enter at least one value");
  //       return;
  //     }
  //     // Custom processing
  //     const processedData = formData.map((item) => ({
  //       ...item,
  //       timestamp: new Date().toISOString(),
  //       user: "current-user",
  //     }));
  //     // Send to custom endpoint or process locally
  //     setSubmittedData(processedData);
  //     // Optionally still send to CWMS by not preventing default
  //   };
  //   const handleReset = () => {
  //     console.log("Form was reset");
  //     setSubmittedData(null);
  //   };
  //   console.log(submittedData);

  return (
    <>
      <div className='bg-gray-50 p-8 rounded-lg shadow-md'>
        <Divider text={divideText} />
        <CWMSForm
          key={project.id}
          office={officeCode}
          cdaUrl={cdaUrl}
          //   onSubmit={handleSubmit}
          //   onReset={handleReset}
          //   resetText='Clear Form'
          resetOnSubmit={false}
          showCalendar={true}
          calendarInterval='15minutes'
          calendarSnapTo='previous'
          unit='EN'
          showButtons={auth.isAuth}
        >
          <CWMSInputTable
            showTimestamps={false}
            columns={columns}
            timeoffsets={[0]}
            disable={!auth.isAuth}
            AllowMissingData={false}
          />
        </CWMSForm>
      </div>
    </>
  );
}
