import { Container, Card, Text, UsaceBox, H2, Hero } from "@usace/groundwork";
import projects from "../../project-meta";

const children = projects.flatMap((p) => p.children);
const base = import.meta.env.BASE_URL;

export default function Home() {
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
            <Text>Welcome to the Data Entry application.</Text>
          </UsaceBox>

          <div className='grid grid-cols-1 gap-10 mt-6 sm:grid-cols-3 items-stretch'>
            {children.map((p) => (
              <a
                key={p.id}
                href={`${base}/projects/${p.id}`}
                // rel='noopener noreferrer'
              >
                <Card>
                  <div className='flex-1'>
                    <H2>{p.text}</H2>
                    <Text>{p.description}</Text>
                  </div>
                  <div className='mt-4 h-80 w-full overflow-hidden'>
                    <img
                      src={[`${base}/${p.img_name}`]}
                      alt={p.text}
                      className='mt-4 h-40 w-full object-cover rounded-md'
                    />
                  </div>
                </Card>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}
