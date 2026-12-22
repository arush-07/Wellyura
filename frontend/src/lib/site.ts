export const siteConfig = {
  name: "Wellyura",
  title:
    "Student Accommodation Abroad Near Universities | Wellyura",
  description:
    "Find student accommodation abroad near universities and study destinations. Compare housing options, locations and costs with Wellyura.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.wellyura.com",
  nav: [
    {
      href: "/accommodation",
      label: "Accommodation",
    },
    {
      href: "/discover",
      label: "Discover",
    },
    {
      href: "/universities",
      label: "Universities",
    },
    {
      href: "/programmes",
      label: "Programmes",
    },
    {
      href: "/countries",
      label: "Countries",
    },
    {
      href: "/refer-and-earn",
      label: "Refer & Earn",
    },
  ],
};
