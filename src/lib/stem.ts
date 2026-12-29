import type { ShopItem } from "@/lib/shop";

/**
 * STEM catalogue, sold on stem.phinetech.co.ke (routes in src/app/stem)
 * with the same cart code as the shop.
 *
 * Names and photographs come from the supplier's product list. Prices
 * match the printed STEM catalogue; change both together. Contents that the
 * list does not state are
 * confirmed on quotation rather than guessed here.
 *
 * The supplier is not named on the public site.
 */

export const STEM_KITS = "Smart system kits";
export const STEM_ROBOTS = "Coding and robotics";

const CONFIRM = "Confirmed in your written quote";

/** Guide price in KES for one item, December 2026. */
const prices: Record<string, number> = {
  "smart-farm": 24500,
  "smart-ranch": 24500,
  "smart-home": 24500,
  "smart-cabin": 24500,
  "smart-transportation": 24500,
  "smart-factory": 32000,
  "arduino-starter-kit": 9800,
  "spider-robot": 17200,
  "robotic-arm": 12700,
  "arduino-smart-car": 18400,
  "microbit-smart-car": 12000,
  "r3-main-board": 2500,
  "r3-expansion-board": 1450,
  "mpython-board": 6100,
  "expansion-board": 1700,
  "temperature-humidity-sensor": 650,
  "light-sensor": 350,
  "raindrop-sensor": 500,
  "gas-sensor": 500,
  "motion-sensor": 800,
  "infrared-sensor": 500,
  "colour-sensor": 1450,
  "optocoupler-switch": 650,
  "clock-module": 500,
  "rgb-led-strip": 400,
  "led-lighting-module": 600,
  "led-module": 400,
  "traffic-light-module": 400,
  "digit-display": 500,
  "display-screen": 1000,
  "buzzer": 250,
  "ai-module": 4800,
  "water-pump": 600,
  "fan-module": 800,
  "atomization-module": 2300,
  "tt-motor": 650,
  "button-module": 250,
  "matrix-keypad": 650,
  "joystick-module": 800,
  "infrared-remote": 400,
};

function kit(
  item: Pick<ShopItem, "slug" | "name" | "category" | "summary" | "description" | "highlights"> & {
    learn: string;
  },
): ShopItem {
  const { learn, ...rest } = item;
  return {
    ...rest,
    kind: "hardware",
    price: prices[item.slug],
    specs: [
      { label: "Learners practise", value: learn },
      { label: "Contents and quantity", value: CONFIRM },
      { label: "Training", value: "Teacher training available from PhineTech" },
    ],
  };
}

export const stemKits: ShopItem[] = [
  kit({
    slug: "smart-farm",
    name: "Smart Farm",
    category: STEM_KITS,
    summary:
      "A model farm that learners build, wire and program to look after itself.",
    description:
      "Learners put together a wooden model farm, connect its electronics and write the code that runs it. They start by reading the temperature and move on to automatic control, the same idea behind a real smart greenhouse.",
    highlights: [
      "Combines building, electronics and coding",
      "A clear link to school gardens and greenhouses",
      "A good first step into climate-smart farming",
    ],
    learn: "Sensing, automation and climate control",
  }),
  kit({
    slug: "smart-ranch",
    name: "Smart Ranch",
    category: STEM_KITS,
    summary:
      "A model livestock ranch for learning how sensors help people care for animals.",
    description:
      "A wooden ranch with electronics for learners to connect and program. It opens up practical questions about livestock: is the shelter too warm, is something moving at night, and what should happen next?",
    highlights: [
      "Brings technology to livestock keeping",
      "Combines building, electronics and coding",
      "Pairs well with the Smart Farm",
    ],
    learn: "Monitoring, alerts and automation",
  }),
  kit({
    slug: "smart-home",
    name: "Smart Home",
    category: STEM_KITS,
    summary:
      "A model house whose lights, entry and climate learners control with code.",
    description:
      "Learners build a wooden house, then wire and program it one system at a time. It turns everyday things such as lights, doors and fans into lessons on circuits, sensors and logic.",
    highlights: [
      "Uses situations learners already know",
      "One small system per lesson",
      "A practical start in electrical skills",
    ],
    learn: "Circuits, access control and home automation",
  }),
  kit({
    slug: "smart-cabin",
    name: "Smart Cabin",
    category: STEM_KITS,
    summary:
      "A compact living space to automate, and a ready model for a habitat project.",
    description:
      "A small wooden cabin with a keypad and electronics to program. It works as a home on Earth, and as a starting point for the question every settlement must answer: what does a small shelter need to keep people safe?",
    highlights: [
      "Compact model for group work",
      "Suits habitat and shelter projects",
      "Combines building, electronics and coding",
    ],
    learn: "Shelter design, access and environment control",
  }),
  kit({
    slug: "smart-transportation",
    name: "Smart Transportation",
    category: STEM_KITS,
    summary:
      "A model road system for learning about signals, sensing and road safety.",
    description:
      "Learners build a small road scene and program how it behaves. It shows how signals and sensors work together to move people and goods safely.",
    highlights: [
      "Teaches road safety and coding together",
      "Shows how separate systems share signals",
      "Good for group and club projects",
    ],
    learn: "Signals, sensing and transport planning",
  }),
  kit({
    slug: "smart-factory",
    name: "Smart Factory",
    category: STEM_KITS,
    summary:
      "A tabletop production line with a conveyor, sorting area and robotic arm.",
    description:
      "A small production line on the desk. Learners program how items move, how they are sorted and how the arm handles them, and see how a modern factory turns materials into products.",
    highlights: [
      "Conveyor, sorting and robotic arm in one model",
      "Introduces manufacturing and quality control",
      "A strong project for older learners",
    ],
    learn: "Production flow, sorting and robotics",
  }),
  kit({
    slug: "arduino-starter-kit",
    name: "Arduino Starter Kit",
    category: STEM_ROBOTS,
    summary:
      "A control board, expansion board and plug-in modules for a first course in electronics.",
    description:
      "The basic electronics for starting to code real hardware. Learners plug modules into the board, write a short program and see something happen. It is the place to begin before a full smart system kit.",
    highlights: [
      "Best starting point for beginners",
      "Modules connect with cables",
      "Parts can be reused in many projects",
    ],
    learn: "Coding, inputs and outputs",
  }),
  kit({
    slug: "spider-robot",
    name: "Bionic Quadruped Spider Robot",
    category: STEM_ROBOTS,
    summary:
      "A four-legged walking robot for exploring movement over uneven ground.",
    description:
      "Wheels are not always the answer. This four-legged robot lets learners study balance, gait and coordinated motors, and compare walking with rolling as a way to explore rough ground.",
    highlights: [
      "Four legs driven by servo motors",
      "Learn from how animals move",
      "Compare with the wheeled cars",
    ],
    learn: "Gait, balance and servo control",
  }),
  kit({
    slug: "robotic-arm",
    name: "Programmable Robotic Arm",
    category: STEM_ROBOTS,
    summary:
      "A desktop arm that learners program to reach, grip and move objects.",
    description:
      "Learners control each joint, then combine the movements into a task such as picking up a sample and placing it somewhere else. The same thinking is used in factories, laboratories and space missions.",
    highlights: [
      "Reaches, grips and moves small objects",
      "Repeatable tasks written in code",
      "Useful for factory and sample-handling projects",
    ],
    learn: "Joints, sequences and precise control",
  }),
  kit({
    slug: "arduino-smart-car",
    name: "Arduino STEAM Smart Car",
    category: STEM_ROBOTS,
    summary:
      "A four-wheel robot car to program for driving and route challenges.",
    description:
      "A programmable car with wheels that allow it to move in more than one direction. Learners plan a route, write the instructions and improve them after each run, as a rover team would.",
    highlights: [
      "Four driven wheels",
      "Suits rover and delivery challenges",
      "Test, measure and improve",
    ],
    learn: "Driving logic, routes and testing",
  }),
  kit({
    slug: "microbit-smart-car",
    name: "Micro:bit STEM Smart Car",
    category: STEM_ROBOTS,
    summary:
      "A small two-wheel robot car for learners taking their first steps in coding.",
    description:
      "A compact car built around the micro:bit, a small board made for classrooms. It is a friendly way to move from code on a screen to a robot on the floor.",
    highlights: [
      "Made for beginners",
      "Small enough for a desk or classroom floor",
      "Ask us whether you also need micro:bit boards",
    ],
    learn: "First programs, movement and sensing",
  }),
];

/* ------------------------------ single parts ------------------------------ */

export const partGroups = [
  "Control boards",
  "Sensors",
  "Lights, sound and displays",
  "Movement, air and water",
  "Buttons and controls",
] as const;

type PartGroup = (typeof partGroups)[number];

function part(
  slug: string,
  name: string,
  category: PartGroup,
  summary: string,
  use: string,
): ShopItem {
  return {
    slug,
    name,
    kind: "hardware",
    price: prices[slug],
    category,
    summary,
    description: `${summary} ${use}`,
    highlights: [
      "Sold as a single part",
      "Useful for spares and for learners' own projects",
      "Ask us which boards and cables you need with it",
    ],
  };
}

const [BOARD, SENSOR, LIGHT, MOVE, INPUT] = partGroups;

export const stemParts: ShopItem[] = [
  part("r3-main-board", "R3 Main Control Board", BOARD, "The small computer that runs a project.", "Learners load their program onto it and it controls the connected parts."),
  part("r3-expansion-board", "R3 Expansion Board", BOARD, "Adds easy plug-in connections to the R3 board.", "It makes it simpler to connect several modules at once."),
  part("mpython-board", "mPython Board (Controller)", BOARD, "A controller board for learning with Python.", "A good next step for learners moving from blocks to written code."),
  part("expansion-board", "Expansion Board", BOARD, "Adds more connections to a controller board.", "Tell us which controller you use and we will confirm that it fits."),

  part("temperature-humidity-sensor", "DHT11 Temperature & Humidity Sensor", SENSOR, "Measures how warm and how humid the air is.", "Use it for weather stations, greenhouses and habitat projects."),
  part("light-sensor", "Light Sensor", SENSOR, "Measures how bright it is.", "Use it to switch lamps on at dusk or to compare growing conditions."),
  part("raindrop-sensor", "Raindrop Sensor", SENSOR, "Detects water drops on its surface.", "Use it to signal rain in a weather or farming project."),
  part("gas-sensor", "Gas Sensor", SENSOR, "Reacts to certain gases in the air.", "Use it to learn about air quality. It is a teaching part, not a certified safety alarm."),
  part("motion-sensor", "Human Motion Sensor", SENSOR, "Detects people moving nearby.", "Use it for automatic lights and alarm projects."),
  part("infrared-sensor", "Infrared Sensor Module", SENSOR, "Uses infrared light to sense what is in front of it.", "Use it in robot projects that respond to nearby objects."),
  part("colour-sensor", "Color Recognition Sensor", SENSOR, "Tells one colour from another.", "Use it to sort objects, as on a production line."),
  part("optocoupler-switch", "Slot-Type Optocoupler Switch", SENSOR, "Notices when something passes through its slot.", "Use it to count objects or measure how fast a wheel turns."),
  part("clock-module", "DS1307 Real-Time Clock Module", SENSOR, "Keeps the time and date for a project.", "Use it for timed watering, alarms and dated measurements."),

  part("rgb-led-strip", "8-Bit RGB LED Strip", LIGHT, "A strip of eight lights that can change colour.", "Use it for status lights and colour patterns."),
  part("led-lighting-module", "LED Lighting Module", LIGHT, "A bright light panel controlled by code.", "Use it for room, street or grow-light models."),
  part("led-module", "8-Bit LED Lighting Module", LIGHT, "A light module for a first coding lesson.", "Use it to learn how a program switches something on and off."),
  part("traffic-light-module", "Traffic Light Module", LIGHT, "Red, yellow and green lights on one board.", "Use it to program a safe road junction."),
  part("digit-display", "4-Digit 7-Segment Display Module", LIGHT, "Shows numbers such as time, score or temperature.", "Use it for clocks, counters and countdowns."),
  part("display-screen", "Display Screen", LIGHT, "A small screen for text and readings.", "Use it to show live measurements from a sensor."),
  part("buzzer", "Buzzer", LIGHT, "Makes sounds and alerts.", "Use it for alarms, signals and simple tunes."),
  part("ai-module", "AI Module", LIGHT, "Adds an AI feature to a learner's project.", "Tell us what you want to build and we will confirm what the module can do."),

  part("water-pump", "Water Pump", MOVE, "A small pump with tubing for moving water.", "Use it for model irrigation and water-recycling projects."),
  part("fan-module", "Fan Module", MOVE, "A small fan that moves air.", "Use it for cooling and ventilation projects."),
  part("atomization-module", "Atomization Module", MOVE, "Turns water into a fine mist.", "Use it for humidity and greenhouse projects."),
  part("tt-motor", "TT Motor with Adapter Board", MOVE, "A geared motor for wheels and moving parts.", "Use it to build learners' own vehicles and machines."),

  part("button-module", "Button Module", INPUT, "A simple push button.", "Use it to start, stop or change what a project does."),
  part("matrix-keypad", "Matrix Keypad", INPUT, "A keypad for entering numbers and codes.", "Use it for door locks and menus."),
  part("joystick-module", "Joystick Module", INPUT, "A thumb joystick with extra buttons.", "Use it to steer a car or move a robotic arm."),
  part("infrared-remote", "Infrared Remote Control", INPUT, "Lets a project respond to infrared remote signals.", "Use it to control lights, fans or a robot from a distance."),
];

export const stemItems: ShopItem[] = [...stemKits, ...stemParts];

export const isStem = (slug: string) => stemItems.some((i) => i.slug === slug);

/** Photographs of the products themselves, so they are shown whole and in colour. */
export const stemPhotos = Object.fromEntries(
  stemItems.map((i) => [
    i.slug,
    { src: `/images/stem/${i.slug}.jpg`, alt: i.name, product: true, small: stemParts.includes(i) },
  ]),
);

/* ------------------------------ study themes ------------------------------ */

type Need = { need: string; question: string; slug: string };

/** The parts of a smart community, and the item that lets learners model each. */
export const communityNeeds: Need[] = [
  { need: "Farms", question: "How does a farm know when to water?", slug: "smart-farm" },
  { need: "Livestock", question: "How do we notice when animals need care?", slug: "smart-ranch" },
  { need: "Homes", question: "How can a home be safer and waste less?", slug: "smart-home" },
  { need: "Roads", question: "How do signals keep people safe?", slug: "smart-transportation" },
  { need: "Work", question: "What can we make and sell locally?", slug: "smart-factory" },
  { need: "Clean air", question: "How do we know the air has changed?", slug: "gas-sensor" },
];

/** Ground readings that sit beside a satellite picture of the same place. */
export const climateItems = [
  "smart-farm",
  "temperature-humidity-sensor",
  "raindrop-sensor",
  "light-sensor",
];

export const wealthItems = ["smart-factory", "smart-ranch", "robotic-arm"];

/** What a settlement beyond Earth needs. */
export const colonyNeeds: Need[] = [
  { need: "Shelter", question: "How do we keep people safe inside?", slug: "smart-cabin" },
  { need: "Water", question: "How do we move it and use it again?", slug: "water-pump" },
  { need: "Exploration", question: "What crosses rough ground best?", slug: "spider-robot" },
];
