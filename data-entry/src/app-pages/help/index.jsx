import {
  Container,
  Breadcrumbs,
  BreadcrumbItem,
  UsaceBox,
  Accordion,
  H3,
} from "@usace/groundwork";
import loginButton from "./assests/login.png";
import logoutButton from "./assests/logout.png";
import projCard from "./assests/projectCard.png";
import sideNav from "./assests/sideBarNav.png";
import topNav from "./assests/topNav.png";
import plotLegend from "./assests/plotLegend.png";
import tableHeader from "./assests/tableHeader.png";
import plotControls from "./assests/plotControls.png";
import maxHours from "./assests/maxHours.png";
import dtSubmission from "./assests/datetimeSubmission.png";
import submit from "./assests/submit.png";
import missingValue from "./assests/missingValue.png";
import failSubmit from "./assests/failSubmit.png";

const baseUrl = import.meta.env.BASE_URL;

export default function Help() {
  return (
    <>
      <Container>
        <Breadcrumbs baseUrl={baseUrl}>
          <BreadcrumbItem href={`${baseUrl}/help`} text='Help' />
        </Breadcrumbs>

        <div className='w-3/4  mx-auto mt-10'>
          <UsaceBox title='Project Data Entry Help'>
            <Accordion heading='Logging In'>
              <div className='py-5 px-5'>
                To send data you must be logged in. Click the{" "}
                <strong>Login</strong> button at the top-right, select your CAC
                certificate, and enter your pin. The button should change to{" "}
                <strong>Logout</strong> and present your name as it appears in
                your email address.
                <img
                  className='ml-5 mt-5 w-64 h-auto'
                  src={loginButton}
                  alt='User Logged in'
                />
                <img
                  className='ml-5 mt-5 w-64 h-auto'
                  src={logoutButton}
                  alt='User Log out'
                />
              </div>
            </Accordion>
            <Accordion heading='Project Selection'>
              <div className='py-5 px-5'>
                There are three ways to select a project, using the{" "}
                <strong>Project Card</strong> on the main page, the{" "}
                <strong>Sidebar</strong>, or <strong>Top Navigation</strong>.
                <div className='flex mt-8 gap-32 justify-center'>
                  <img
                    className='ml-5 mt-5 w-64 h-auto'
                    src={projCard}
                    alt='User Log out'
                  />
                  <img
                    className='ml-5 mt-5 w-32 h-auto'
                    src={sideNav}
                    alt='User Log out'
                  />
                </div>
                <div className='flex mt-8 justify-center'>
                  <img
                    className='ml-5 mt-5 w-64 h-auto'
                    src={topNav}
                    alt='User Log out'
                  />
                </div>
              </div>
            </Accordion>
            <Accordion heading='Project Plots'>
              <div className='py-5 px-5'>
                Each project includes plots for each of the column entries in
                their respective order.
                <img
                  className='ml-5 mt-5 w-lg h-auto'
                  src={tableHeader}
                  alt='table header'
                />
                <img
                  className='ml-5 mt-5 mb-5 w-sm h-auto'
                  src={plotLegend}
                  alt='plot legend'
                />
                The timewindow is set to the current system time and 36 hours
                back.
                <div className='my-8'>
                  <H3>t1 = now - 36 hours, t2 = now</H3>
                </div>{" "}
                Time series retrieved from the database are the{" "}
                <strong>revised (man-rev)</strong> dataset. When the user
                submits data it is first saved to the database in a{" "}
                <strong>raw (man-raw)</strong> dataset and immediately copied
                over to the revised dataset (copy no overwrite). In most cases
                the data is quickly available in the revised dataset, but the
                user should consider waiting 10-30 seconds before refreshing the
                page to view updated plots. <strong>Remember</strong>, raw data
                entries can <strong>NOT</strong> be overwritten. There are
                mutliple built-in plotting controls and each one affects every
                data trace on the plot.
                <div className='flex mt-8 gap-32 justify-center'>
                  <img
                    className='ml-5 mt-5 mb-5 w-64 h-auto'
                    src={plotControls}
                    alt='plot controls'
                  />
                  <div className='my-8'>
                    <div>Available plotting options:</div>
                    <div>1. Download plot as png</div>
                    <div>2. Zoom, Zoom out, Zoom in</div>
                    <div>3. Pan</div>
                    <div>4. Autoscale</div>
                    <div>5. Reset axes</div>
                  </div>
                </div>
              </div>
            </Accordion>
            <Accordion heading='Data Definitions'>
              <div className='py-5 px-5'>
                <div>
                  <u>Revised:</u>{" "}
                  <strong>
                    <i>.revised</i>
                  </strong>{" "}
                  defines data that has been reviewed and a time series allowed for modification.
                </div>
                <div className='py-2'>
                  <u>Redundant:</u>{" "}
                  <strong>
                    <i>.redundant</i>
                  </strong>{" "}
                  defines data from an automated recording gage.
                </div>
                <div className='py-2'>
                  <u>Top of Power:</u> location level defining the top of the
                  project{"'"}s power pool.
                </div>
                <div className='py-2'>
                  <u>Top of Inactive:</u> location level defining the top of the
                  inactive pool, which is typically equal to the bottom of the power pool.
                </div>
                <div className='py-2'>
                  <u>Top of SEPA Power:</u> location level defining the top of
                  the South Eastern Power Administration Power Marketing Zone.
                </div>
                <div className='py-2'>
                  <u>Bottom of SEPA Power:</u> location level defining the
                  bottom of the South Eastern Power Administration Power
                  Marketing Zone.
                </div>
                <div className='py-2'>
                  <u>Top of Surcharge:</u> location level defining the uppermost
                  zone of the reservoir.
                </div>
                <div className='py-2'>
                  <u>Top of GC Plus:</u> location level defining the guide curve
                  plus a tolerance above the guide curve.
                </div>
                <div className='py-2'>
                  <u>Top of GC Minus:</u> location level defining the guide
                  curve plus a tolerance below the guide curve.
                </div>
              </div>
            </Accordion>
            <Accordion heading='Data Entry'>
              <div className='py-5 px-5'>
                The data entry page includes the{" "}
                <strong>Number of Hours</strong> (max allowed is 12 hours),{" "}
                <strong>Submission Time</strong>, and spreadsheet like table
                with columns and rows for data entry.
                <div className='my-8'>
                  <img
                    className='ml-5 mt-5 mb-5 w-64 h-auto'
                    src={maxHours}
                    alt='max hours'
                  />
                  <img
                    className='ml-5 mt-5 mb-5 w-64 h-auto'
                    src={dtSubmission}
                    alt='datetime submission'
                  />
                  <img
                    className='ml-5 mt-5 mb-5 w-lg h-auto'
                    src={tableHeader}
                    alt='table header'
                  />
                </div>
                The <strong>Number of Hours</strong> defaults to one hour and
                the <strong>Submission Time</strong> to the current date and
                time on each page refresh. Submission Time is set to{" "}
                <strong>Snap to Previous</strong> which selects the current hour
                with minutes <strong>:00</strong>. Dates and times can be
                changed using the calendar icon, selecting and typing values, or
                using up and down arrows.{" "}
                <strong>
                  Make sure time is in the correct a.m. or p.m. before
                  submitting.
                </strong>{" "}
                Current implementation of these web components only allow for
                the 12-hour time format.
              </div>
            </Accordion>
            <Accordion heading='Submit Data'>
              <div className='py-5 px-5'>
                If the user is logged in and has been authenticated, there will
                be two buttons below the data table, <strong>Reset</strong> and{" "}
                <strong>Submit</strong>. Check dates, times, entries, and
                submit.
                <div className='my-8'>
                  <img
                    className='ml-5 mt-5 mb-5 h-auto'
                    src={submit}
                    alt='submit button'
                  />
                </div>
                If there are any errors, missing cell value notifications will
                appear in the table, and error messages will appear in
                upper-right. <strong>Multiple submissions are allowed.</strong>
                <div className='my-8'>
                  <img
                    className='ml-5 mt-5 mb-5 w-64 h-auto'
                    src={missingValue}
                    alt='missing value'
                  />
                  <img
                    className='ml-5 mt-5 mb-5 w-64 h-auto'
                    src={failSubmit}
                    alt='failed submit'
                  />
                </div>
                <div className='my-8'>
                  <H3>
                    Data entry does require a value in each cell and zeros are a
                    value.
                  </H3>
                </div>
              </div>
            </Accordion>
            <Accordion heading='Troubleshooting'>
              <div className='py-5 px-5'>
                1. Data is not submitting: Make sure you are logged in by trying
                to log out and back in again.
                <br />
                <br />
                2. Data still not submitting: Try to hard refresh the page by
                holding the shift key while clicking the refresh button in the
                browser. If this does not work, close all tabs/pages/browser and
                start a new session.
                <br />
                <br />
                The current implementation does require the user to have roles
                added to the Water Management database before any login will
                work successfully.
                <br />
                <br />
                <H3>
                  User login tokens are short-lived, and the user{"'"}s access
                  will expire automatically.
                </H3>
              </div>
            </Accordion>
          </UsaceBox>
        </div>
      </Container>
    </>
  );
}
