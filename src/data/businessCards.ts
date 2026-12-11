import { leadership } from "./leadership";
import { SITE } from "../config";

export interface BusinessCardDetails {
  slug: string;
  name: string;
  title: string;
  postnominal?: string;
  portrait: string;
  email: string;
  phone: string;
  phoneDisplay: string;
  phoneLabel: string;
  linkedin?: string;
}

const contacts: Record<string, Pick<BusinessCardDetails, "email" | "phone" | "phoneDisplay" | "phoneLabel">> = {
  "rita-irurhe": {
    email: "rita.irurhe@zendalelimited.com",
    phone: "+2349067063586",
    phoneDisplay: "+234 906 706 3586",
    phoneLabel: "Direct phone",
  },
  "bukola-oladipupo": {
    email: "hr@zendalelimited.com",
    phone: "+2349136092819",
    phoneDisplay: "+234 913 609 2819",
    phoneLabel: "Direct phone",
  },
  "everester-oguh": {
    email: "everester.oguh@zendalelimited.com",
    phone: "+2348128012255",
    phoneDisplay: "+234 812 801 2255",
    phoneLabel: "Direct phone",
  },
  "tunde-oyelakin": {
    email: "cfo@zendalelimited.com",
    phone: SITE.phoneE164,
    phoneDisplay: SITE.phoneDisplay,
    phoneLabel: "Zendale office line",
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
