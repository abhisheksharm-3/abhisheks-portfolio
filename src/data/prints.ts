import type { PhotoType } from "@/lib/types/components";

/**
 * Halftone screen prints of India, shared free for use in projects on the Notion page below, and
 * self-hosted in public/images/prints/ because Notion's signed image links expire. They are not
 * Abhishek's photographs, so they stay out of SITE_MEDIA and are credited in the footer. Each
 * caption is the place the print shows.
 */
export const PRINTS_SOURCE_URL =
  "https://app.notion.com/p/20-Indian-halftone-backgrounds-use-them-in-your-projects-42963102929e8030a114fd28a750d2b7";

/** A print, its place, and that place's coordinates when the caption names somewhere real. */
export type PrintType = PhotoType & { coordinates?: string };

const print = (
  name: string,
  place: string,
  alt: string,
  latLng?: readonly [number, number],
): PrintType => ({
  src: `/images/prints/${name}.webp`,
  alt: `halftone print: ${alt}`,
  width: 1672,
  height: 941,
  caption: place,
  coordinates: latLng && `${latLng[0].toFixed(2)}° n, ${latLng[1].toFixed(2)}° e`,
});

export const PRINTS = {
  himalayanMonastery: print(
    "himalayan-monastery",
    "sikkim",
    "a monastery under snow peaks, prayer flags strung across the slope",
    [27.33, 88.61],
  ),
  kolkataTram: print(
    "kolkata-tram",
    "kolkata",
    "a blue tram passing a white domed memorial under bougainvillea",
    [22.57, 88.36],
  ),
  desertArch: print(
    "desert-arch",
    "jaisalmer",
    "a camel on the dunes at sunset, framed by a carved sandstone arch",
    [26.91, 70.91],
  ),
  keralaHouseboat: print(
    "kerala-houseboat",
    "alleppey",
    "a houseboat on still backwaters under coconut palms",
    [9.5, 76.34],
  ),
  rootBridge: print(
    "root-bridge",
    "meghalaya",
    "a living root bridge over a forest stream",
    [25.25, 91.67],
  ),
  keralaBackwaters: print(
    "kerala-backwaters",
    "kerala",
    "a houseboat drifting past a temple on the backwaters",
    [9.62, 76.43],
  ),
  nagalandHills: print(
    "nagaland-hills",
    "nagaland",
    "timber houses on blue ridges, a woven shawl on the railing",
    [25.67, 94.11],
  ),
  rootBridgeForest: print(
    "root-bridge-forest",
    "meghalaya",
    "a root bridge deep in a misty forest, the path running into the trees",
    [25.25, 91.67],
  ),
  delhiColonnade: print(
    "delhi-colonnade",
    "connaught place, delhi",
    "a curved white colonnade under a spreading tree",
    [28.63, 77.22],
  ),
  jatayuRock: print(
    "jatayu-rock",
    "jatayu, kerala",
    "a giant stone bird sculpture on a green hilltop",
    [8.87, 76.87],
  ),
  peacock: print(
    "peacock",
    "somewhere green",
    "a peacock with its tail fanned among flowering branches",
  ),
  ladakhMonastery: print(
    "ladakh-monastery",
    "ladakh",
    "a whitewashed monastery on a ridge above a winding road",
    [34.06, 77.67],
  ),
  templeTank: print(
    "temple-tank",
    "tamil nadu",
    "a temple tower reflected in its stepped water tank",
    [9.92, 78.12],
  ),
  mistyHills: print(
    "misty-hills",
    "the northeast",
    "a bamboo hut above rolling hills wrapped in mist",
  ),
  rajasthanHaveli: print(
    "rajasthan-haveli",
    "rajasthan",
    "a haveli courtyard of sandstone arches and bougainvillea",
    [26.92, 75.82],
  ),
  ladakhStupas: print(
    "ladakh-stupas",
    "ladakh",
    "white stupas and prayer flags below a snow range",
    [34.16, 77.58],
  ),
  tiger: print(
    "tiger",
    "ranthambore",
    "a tiger standing in the forest below a hilltop pavilion",
    [26.02, 76.5],
  ),
  himalayanValley: print(
    "himalayan-valley",
    "the himalaya",
    "a river valley under snow peaks, a bear and a deer by the water",
  ),
  kathakali: print(
    "kathakali",
    "kerala",
    "a kathakali dancer in full makeup and crown beside a temple tower",
    [10.74, 76.3],
  ),
  rajasthanChhatri: print(
    "rajasthan-chhatri",
    "udaipur",
    "a domed chhatri seen through a carved arch at dusk",
    [24.58, 73.68],
  ),
  desertFort: print(
    "desert-fort",
    "jaisalmer",
    "a camel below a desert fort under a huge setting sun",
    [26.91, 70.91],
  ),
  varanasiGhats: print(
    "varanasi-ghats",
    "varanasi",
    "a lone boat on the river before the ghats at sunset, lamps on the steps",
    [25.31, 83.01],
  ),
} satisfies Record<string, PrintType>;

/** The 404, error, and loading pages each keep one print to themselves; the footer draws from the rest. */
export const NOT_FOUND_PRINT = { ...PRINTS.rootBridgeForest, caption: "a root bridge, meghalaya" };
export const ERROR_PRINT = { ...PRINTS.varanasiGhats, caption: "one boat on the ganga, varanasi" };
export const LOADING_PRINT = { ...PRINTS.kolkataTram, caption: "a tram on its way, kolkata" };

const STATE_PRINT_SOURCES = [NOT_FOUND_PRINT.src, ERROR_PRINT.src, LOADING_PRINT.src];
export const FOOTER_PRINTS = Object.values(PRINTS).filter(
  (entry) => !STATE_PRINT_SOURCES.includes(entry.src),
);
