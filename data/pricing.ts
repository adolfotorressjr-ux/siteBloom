/** Starting prices. Change them here and the homepage updates. */
export const pricingNote = "Every project gets a quote after a quick call.";

export const plans = [
  {
    name: "Landing Page",
    lead: "Starting at",
    price: "$250",
    description: "One focused page that gets people to call, book or buy.",
    addOn: false,
  },
  {
    name: "Business Website",
    lead: "Starting at",
    price: "$400",
    description: "Up to 5 pages. Everything customers need to choose you.",
    addOn: false,
  },
  {
    name: "Premium Website",
    lead: "Starting at",
    price: "$650",
    description: "Up to 8 pages, with room for galleries and more detail. Custom form included.",
    addOn: false,
  },
  {
    name: "Custom form add-on",
    lead: "Landing or Business",
    price: "+$100",
    description: "Quote requests, intake or booking forms that land in your inbox. Free with Premium.",
    addOn: true,
  },
] as const;
