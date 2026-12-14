// Z1 Winterfest 2026 - event schedule (source of truth for the "festival trail" SVG).
// Times are 24h decimals (7 = 7 AM, 17 = 5 PM). Display text comes from i18n.js (keys ev.<id>, note.<noteKey>).
// kind: 'fun' (no registration), 'comp' (competition), 'finale' (not a competition).
// comps: names from competitions.js this slot belongs to (a slot can cover several, e.g. Singing -> Bollywood + Classical).
const VENUES = {
    lawn: { key: "venue.lawn", color: "#7bd88f" },
    prana: { key: "venue.prana", color: "#6cb6ff" },
};

const FESTIVAL_SCHEDULE = [
    {
        id: "d19", date: "2026-12-19", dow: "Sat", day: 19,
        slots: [
            { id: "walkathon", start: 7, end: 8, venue: "prana", kind: "fun", noteKey: "walkathon" },
            { id: "lemon", start: 9, end: 11, venue: "lawn", kind: "comp", comps: ["Lemon & Spoon Race"] },
            { id: "balloon", start: 11, end: 13, venue: "lawn", kind: "comp", comps: ["Balloon Waddle Race"] },
            { id: "tug", start: 17, end: 19, venue: "lawn", kind: "comp", comps: ["Tug of War (Teams of 6)"] },
            { id: "pickup", start: 19, end: 21, venue: "lawn", kind: "comp", comps: ["Object Pickup"] },
        ],
    },
    {
        id: "d20", date: "2026-12-20", dow: "Sun", day: 20,
        slots: [
            { id: "cycling", start: 7, end: 8, venue: "prana", kind: "comp", comps: ["Slow Cycling"] },
            { id: "treasure", start: 8, end: 12, venue: "prana", kind: "comp", comps: ["Treasure Hunt (Teams of 4)"] },
            { id: "sing1", start: 17, end: 19, venue: "prana", kind: "comp", comps: ["Singing-Bollywood", "Singing-Classical"], noteKey: "sing1" },
            { id: "dance1", start: 19, end: 21, venue: "prana", kind: "comp", comps: ["Dance-Bollywood", "Dance-Classical"], noteKey: "dance1" },
        ],
    },
    {
        id: "d25", date: "2026-12-25", dow: "Fri", day: 25,
        slots: [
            { id: "xmas", start: 7, end: 8, venue: "lawn", kind: "fun", noteKey: "xmas" },
            { id: "drawing", start: 8, end: 10, venue: "lawn", kind: "comp", comps: ["Drawing"] },
            { id: "snakes", start: 10, end: 13, venue: "lawn", kind: "comp", comps: ["Snakes & Ladders"] },
            { id: "musical", start: 17, end: 19, venue: "lawn", kind: "comp", comps: ["Musical Chairs"] },
            { id: "tambola", start: 19, end: 21, venue: "lawn", kind: "comp", comps: ["Tambola"] },
        ],
    },
    {
        id: "d26", date: "2026-12-26", dow: "Sat", day: 26,
        slots: [
            { id: "sack", start: 8, end: 10, venue: "lawn", kind: "comp", comps: ["Sack Race"] },
            { id: "sprint", start: 10, end: 12, venue: "lawn", kind: "comp", comps: ["Kids' Sprint"] },
            { id: "jump", start: 17, end: 19, venue: "lawn", kind: "comp", comps: ["Jump In & Out"] },
            { id: "sing2", start: 19, end: 21, venue: "prana", kind: "comp", comps: ["Singing-Bollywood", "Singing-Classical"] },
        ],
    },
    {
        id: "d27", date: "2026-12-27", dow: "Sun", day: 27,
        slots: [
            { id: "masterchef", start: 8, end: 13, venue: "lawn", kind: "comp", comps: ["Master Chef (Cooking without fire)", "Master Chef"] },
            { id: "dancefancy", start: 16, end: 18, venue: "lawn", kind: "comp", comps: ["Dance-Bollywood", "Dance-Classical", "Fancy Dress"] },
            { id: "ramp", start: 18, end: 19, venue: "lawn", kind: "comp", comps: ["Ramp Walk"], noteKey: "ramp" },
            { id: "prizes", start: 19, end: 21, venue: "lawn", kind: "finale", noteKey: "prizes" },
        ],
    },
    {
        id: "d31", date: "2026-12-31", dow: "Thu", day: 31,
        slots: [
            { id: "finale", start: 6, end: 21, venue: "lawn", kind: "finale", allDay: true, noteKey: "finale" },
        ],
    },
];
