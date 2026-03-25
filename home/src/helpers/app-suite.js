const base = import.meta.env.BASE_URL;
const baseUrl = base.replace("/home", "")

const topBarLinks = [
  {
    id: "data-entry",
    text: "Data Entry",
    href: `${baseUrl}/data-entry`,
  },
];

export default topBarLinks;
