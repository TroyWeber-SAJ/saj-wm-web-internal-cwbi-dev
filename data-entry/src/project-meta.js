const baseUrl = import.meta.env.BASE_URL;

const projects = [
  {
    id: "ror",
    text: "Run-of-River",
    children: [
      {
        id: "cor",
        text: "Cordell Hull",
        href: "",
        description:
          "Concrete gravity and earthfill embankment with a total length of 1,306 feet.  Primary purposes include Navigation, Hydropower, and Recreation.  Cordell Hull is located on the Cumberland River a mile 313.5 in Smith County, TN.",
        img_name: "cordell_hull.jpg",
      },
      {
        id: "old",
        text: "Old Hickory",
        href: "",
        description:
          "Combination concrete gravity and rolled earthfill embankment structure with a total length of 37,50 feet.  Primary project purposes include Navigation and Hydropower.  Old Hickory is located on Cumberland River mile 216.2 in Davidson County, TN.",
        img_name: "old_hickory.jpg",
      },
      {
        id: "che",
        text: "Cheatham",
        href: "",
        description:
          "Concrete gravity structure with a total length of 981 feet. Primary project purposes include Navigation and Hydropower.  Cheatham Dam is located at Cumberland river mile 148.7 in Cheatham County, TN",
        img_name: "cheatham.jpg",
      },
      {
        id: "bar",
        text: "Barkley",
        href: "",
        description:
          "Combination concrete gravity and rolled earthfill embankment structure with a total length of 10,180 feet.  Primary project purposes include Flood Control, Navigation, and Hydropower.  Barkley Dam is located at Cumberland River mile 30.6.",
        img_name: "barkley.jpg",
      },
    ],
  },
  {
    id: "storage",
    text: "Storage Projects",
    children: [
      {
        id: "wol",
        text: "Wolf Creek",
        href: "",
        description:
          "Combination concrete gravity and rolled earthfill embankment with a total length of 5,736 feet.  Primary project purposes include Flood Control and Hydropower.  Wolf Creek Dam is located on Cumberland River mile 460.9 in Russel County, KY.",
        img_name: "wolf_creek.jpg",
      },
      {
        id: "dal",
        text: "Dale Hollow",
        href: "",
        description:
          "Concrete gravity dam with a total length of 1,717 feet.  Primary project purposes include Flood Control and Hydropower.  Dale Hollow is located on Obey River mile 7.3 in Clay County, TN.",
        img_name: "dale_hollow.jpg",
      },
      {
        id: "cen",
        text: "Center Hill",
        href: "",
        description:
          "Combination concrete gravity and rolled earthfill embankment with a total length of 2,160 feet.  Primary project purposes include Flood Control and Hydropower.  Center Hill Dam is located on Caney Fork River mile 26.6 in Dekalb County, TN.",
        img_name: "center_hill.jpg",
      },
      {
        id: "jpp",
        text: "J Percy Priest",
        href: "",
        description:
          "Concrete gravity and earthfill embankment with a total length of 2,716 feet.  Primary purposes include Flood Control, Hydropower, and Recreation.  J Percy Priest is located on Stones River mile 6.8 in Davidson County, TN.",
        img_name: "j_percy_priest.jpg",
      },
    ],
  },
  {
    id: "upper",
    text: "Upper Cumberland",
    children: [
      {
        id: "lau",
        text: "Laurel",
        href: "",
        description:
          "A rockfill with impervious core dam with a total length of 1,420 feet.  Primary project purposes include Hydropower and Recreation.  Laurel Dam is located on Laurel River mile 2.3 in Laurel County, KY.",
        img_name: "laurel2.jpg",
      },
      {
        id: "mar",
        text: "Martins Fork",
        href: "",
        description:
          "A concrete gravity structure with a total length of 5041 feet.  Primary project purposes include Flood Control, Recreation, and Water Quality.  Martins Fork is located on Martins Fork River mile 15.6 in Harlan County, KY.",
        img_name: "martins_fork.jpg",
      },
    ],
  },
];

export default projects.map((project) => ({
  ...project,
  children: project.children.map((child) => ({
    ...child,
    href: `${baseUrl}/projects/${child.id}`,
  })),
}));
