export interface TestimonialItem {
  id: string;
  title: string;
  quote: string;
  name: string;
  company: string;
  city: string;
  date: string;
  photo?: string;
  rating?: number;
  sourceUrl?: string;
  isPlaceholder: boolean;
}

export const testimonialsContent = {
  heading: "What businesses say about Zbot",
  highlight: "Zbot",
  sub: "Experiences shared by the teams who use it.",
  items: [
    {
      id: "p1",
      title: "[Customer review title]",
      quote: "[Customer's own words]",
      name: "[Name]",
      company: "[Company, City]",
      city: "",
      date: "[Date]",
      isPlaceholder: true,
    },
    {
      id: "p2",
      title: "[Customer review title]",
      quote: "[Customer's own words]",
      name: "[Name]",
      company: "[Company, City]",
      city: "",
      date: "[Date]",
      isPlaceholder: true,
    },
    {
      id: "p3",
      title: "[Customer review title]",
      quote: "[Customer's own words]",
      name: "[Name]",
      company: "[Company, City]",
      city: "",
      date: "[Date]",
      isPlaceholder: true,
    },
    {
      id: "p4",
      title: "[Customer review title]",
      quote: "[Customer's own words]",
      name: "[Name]",
      company: "[Company, City]",
      city: "",
      date: "[Date]",
      isPlaceholder: true,
    },
    {
      id: "p5",
      title: "[Customer review title]",
      quote: "[Customer's own words]",
      name: "[Name]",
      company: "[Company, City]",
      city: "",
      date: "[Date]",
      isPlaceholder: true,
    },
  ] as TestimonialItem[],
};
