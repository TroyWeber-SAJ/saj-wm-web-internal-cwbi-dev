import { Container, Card, Text, Hero, UsaceBox, H2 } from "@usace/groundwork";

export default function Home() {
  const base = import.meta.env.BASE_URL;
  const baseUrl = base.replace("/home", "");

  return (
    <>
      <Hero
        image={[
          `${base}/martins_fork.jpg`,
          `${base}/laurel2.jpg`,
          `${base}/wolf_creek.jpg`,
          `${base}/dale_hollow.jpg`,
          `${base}/center_hill.jpg`,
          `${base}/j_percy_priest.jpg`,
          `${base}/cordell_hull.jpg`,
          `${base}/old_hickory.jpg`,
          `${base}/cheatham.jpg`,
          `${base}/barkley.jpg`,
        ]}
        alt={[
          "Martins Fork",
          "Laurel",
          "Wolf Creek",
          "Dale Hollow",
          "Center Hill",
          "J Percy Priest",
          "Cordell Hull",
          "Old Hickory",
          "Cheatham",
          "Barkley",
        ]}
        title={`${__OFFICE_CODE__.toUpperCase()} ${__PKG_NAME__.toUpperCase()}`}
      />

      <Container>
        <div className='mt-6'>
          <UsaceBox title='Welcome'>
            <Text>
              Welcome to the Nashville District (SAJ) Internal Application Suite
              — your centralized workspace for managing and monitoring the
              Cumberland River Basin, also known as the Wasioto. This suite
              provides a comprehensive set of tools designed to support Water
              Managers, Project Operators (Dam Tenders), and others interested
              in the status and operations of the Basin. Whether you’re
              coordinating water resources, overseeing dam operations, or
              exploring real-time basin data, these applications bring all
              essential resources together in one place.
            </Text>
          </UsaceBox>

          <div className='grid grid-cols-1 gap-10 mt-6 sm:grid-cols-3'>
            <a
              href={`${baseUrl}/data-entry`}
              target='_blank'
              rel='noopener noreferrer'
            >
              <Card>
                <H2>Water Management Project Data Entry</H2>
                <Text>Water Management Project Data Entry.</Text>
                <img
                  src={[`${base}/data-entry.png`]}
                  alt='data entry tool'
                  className='mt-4 h-40 w-full object-cover rounded-md'
                />
              </Card>
            </a>
            <a href={`${base}/`} target='_blank' rel='noopener noreferrer'>
              <Card>
                <H2>Application 2</H2>
                <Text>Application 2.</Text>
                <img
                  src={[`${base}/coming-soon.png`]}
                  alt='Description'
                  className='mt-4 h-40 w-full object-cover rounded-md'
                />
              </Card>
            </a>
            <a href={`${base}/`} target='_blank' rel='noopener noreferrer'>
              <Card>
                <H2>Application 3</H2>
                <Text>Application 3.</Text>
                <img
                  src={[`${base}/coming-soon.png`]}
                  alt='Description'
                  className='mt-4 h-40 w-full object-cover rounded-md'
                />
              </Card>
            </a>
          </div>
        </div>
      </Container>
    </>
  );
}
