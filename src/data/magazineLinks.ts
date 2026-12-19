// Printed folios in the 44-page 2026 edition. The directory on p. 43 also
// supplies contacts for the related features and goodwill messages.
const call = (name: string, number: string) => ({ label: `Call ${name}`, href: `tel:${number}` });
const email = (name: string, address: string) => ({ label: `Email ${name}`, href: `mailto:${address}` });
const website = (name: string, domain: string) => ({ label: `${name} website`, href: `https://${domain}/` });

const groupCall = call("Zendale group office", "+2349061829702");
const groupEmail = email("Zendale", "info@zendalelimited.com");
const groupSite = website("Zendale", "www.zendalelimited.com");
const skyhighSite = website("Skyhigh", "skyhighmedicalcentre.com");
const finnihSite = website("Finnih", "finnihmedicalcentre.com");
const icuSite = website("Mainland ICU & Dialysis", "mainlandhospitalicu.com");
const endoscopySite = website("Zendale Endoscopy", "zendaleendoscopy.com");
const fertilitySite = website("Kindred Path", "ifmkindredpathfertilitycentre.com");
const lifeSite = website("Life Centre Medicals", "lifecentermedicals.com");
const consultingSite = website("Zendale Consulting", "zendaleconsulting.com");

const skyhigh = [
  call("Skyhigh · 0810 099 6560", "+2348100996560"),
  call("Skyhigh · 0808 974 9877", "+2348089749877"),
  email("Skyhigh", "clientservices@skyhighmedicalcentre.com"),
  skyhighSite,
];
const finnihCall = call("Finnih", "+2348108248414");
const finnihEmail = email("Finnih", "wecare@finnihmedicalcentre.com");
const intensiveCare = [
  call("Mainland ICU & Dialysis", "+2347070027400"),
  email("Mainland ICU & Dialysis", "clientservice@mainlandhospitalicu.com"),
  icuSite,
];
const endoscopy = [
  call("Zendale Endoscopy", "+2347070566272"),
  email("Zendale Endoscopy", "clientservice@zendaleendoscopy.com"),
  endoscopySite,
];
const fertility = [
  call("Kindred Path", "+2349132347955"),
  email("Kindred Path", "info@kindredpathifm.com"),
  fertilitySite,
];
// Life Centre uses "center" in its URL and "centre" in its email address.
const lifeCentre = [
  call("Life Centre Medicals", "+2349095059596"),
  email("Life Centre Medicals", "hello@lifecentremedicals.com"),
  lifeSite,
];
const consultingEmail = email("Zendale Consulting", "hello@zendaleconsulting.com");

export const magazineLinks: Record<number, { label: string; href: string }[]> = {
  2: [
    website("HBA for Africa", "www.hbaforafrica.com"),
    call("HBA · 0703 077 7123", "+2347030777123"),
    call("HBA · 0806 232 9108", "+2348062329108"),
    email("HBA advisory", "advisory@hbaforafrica.com"),
    email("HBA enquiries", "contact@hbaforafrica.com"),
  ],
  3: [groupSite],
  5: [groupSite],
  9: [groupCall, groupEmail],
  11: [skyhighSite, finnihSite, icuSite, endoscopySite, fertilitySite, lifeSite],
  12: skyhigh,
  13: [
    { label: "WhatsApp Finnih", href: "https://wa.me/2348108248414" },
    finnihCall,
    finnihEmail,
    finnihSite,
  ],
  14: intensiveCare,
  15: endoscopy,
  16: fertility,
  17: [groupCall],
  18: [groupCall],
  19: [groupCall, consultingEmail, consultingSite],
  20: [groupCall],
  21: lifeCentre,
  22: lifeCentre,
  23: lifeCentre,
  24: [groupCall, groupEmail],
  25: [
    website("Edenè Wellness", "www.edenewellness.com"),
    call("Edenè · 0706 902 0213", "+2347069020213"),
    call("Edenè · 0903 005 7694", "+2349030057694"),
    { label: "Edenè on Instagram", href: "https://www.instagram.com/edenewellness_/" },
  ],
  28: [
    website("Luxé Dental", "luxedental.com.ng"),
    call("Luxé Dental", "+2349044374007"),
    { label: "Luxé Dental on Instagram", href: "https://www.instagram.com/luxedental.ng/" },
  ],
  31: [
    finnihCall,
    finnihEmail,
    call("Flavors by Mide", "+2347067531286"),
    { label: "WhatsApp Flavors by Mide", href: "https://wa.me/2348169008065" },
  ],
  35: [skyhighSite, finnihSite],
  36: [icuSite, endoscopySite],
  37: [fertilitySite, lifeSite],
  38: [groupCall],
  39: [consultingSite, groupCall],
  43: [
    ...skyhigh,
    finnihCall,
    finnihEmail,
    finnihSite,
    ...intensiveCare,
    ...endoscopy,
    ...fertility,
    ...lifeCentre,
    groupCall,
    groupEmail,
    groupSite,
    consultingEmail,
    consultingSite,
  ],
  44: [
    website("Cavidel", "www.cavidel.com"),
    email("Cavidel", "consultant@cavidel.com"),
    call("Cavidel", "+2347068700509"),
  ],
};
