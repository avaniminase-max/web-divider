export const routes = {
  home: "/",
  about: "/about",
  services: "/services",
  work: "/work",
  contact: "/contact",
};

export const pageLinks = [
  { label: "Home", to: routes.home },
  { label: "About Us", to: `${routes.about}#about` },
  { label: "Services", to: `${routes.services}#services` },
  { label: "Our Work", to: `${routes.work}#work` },
  { label: "Contact", to: `${routes.contact}#contact` },
];
