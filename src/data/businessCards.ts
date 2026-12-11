import { leadership } from "./leadership";

export interface BusinessCardDetails {
  slug: string;
  name: string;
  title: string;
  postnominal?: string;
  portrait: string;
  email: string;
  directPhone?: string;
  directPhoneDisplay?: string;
  linkedin?: string;
}

const contacts: Record<string, Pick<BusinessCardDetails, "email" | "directPhone" | "directPhoneDisplay">> = {
  "rita-irurhe": {
    email: "rita.irurhe@zendalelimited.com",
    directPhone: "+2349067063586",
    directPhoneDisplay: "+234 906 706 3586",
  },
  "bukola-oladipupo": {
    email: "hr@zendalelimited.com",
    directPhone: "+2349136092819",
    directPhoneDisplay: "+234 913 609 2819",
  },
  "everester-oguh": {
    email: "everester.oguh@zendalelimited.com",
    directPhone: "+2348128012255",
    directPhoneDisplay: "+234 812 801 2255",
  },
  "tunde-oyelakin": {
    email: "cfo@zendalelimited.com",
  },
};

export const businessCards: BusinessCardDetails[] = leadership.filter(person => person.id in contacts).map(person => ({
  slug: person.id,
  name: person.name,
  title: person.title.replace(" (CEO)", ""),
  postnominal: person.postnominal,
  portrait: person.image,
  linkedin: person.linkedin,
  ...contacts[person.id],
}));
