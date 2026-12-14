// Z1 Winterfest 2026 - competitions & eligibility.
//
// Shared by the registration page (index.html) and the volunteer pages (winner.html, expense.html).
// Fields:
//   name, ageGroups, teamBased, displayAgeGroups, numberOfWinners, genderSeparated  -> used by the volunteer pages (unchanged schema)
//   minAge / maxAge      -> real eligibility (in years, inclusive; maxAge null = no upper limit)
//   registrationRequired -> true only for events that cannot be joined as a walk-in
//   teamSize             -> for team events (teams are formed on the spot, nothing is collected in the form)
const competitionsData = (function () {
    const ALL = ["3-5", "6-9", "10-13", "14-17", "18-35", "36-55", "56+"];
    const FROM_6 = ALL.slice(1);

    const c = (name, o) => Object.assign({
        name,
        ageGroups: ALL,
        teamBased: false,
        displayAgeGroups: "",
        numberOfWinners: 1,
        genderSeparated: false,
        minAge: 3,
        maxAge: null,
        registrationRequired: false,
    }, o);

    return [
        {
            category: "Games",
            competitions: [
                c("Lemon & Spoon Race"),
                c("Musical Chairs"),
                c("Kids' Sprint", { ageGroups: ["3-5", "6-9", "10-13", "14-17"], maxAge: 17 }),
                c("Jump In & Out", { ageGroups: FROM_6, minAge: 6 }),
                c("Balloon Waddle Race", { ageGroups: FROM_6, minAge: 6 }),
                c("Object Pickup", { ageGroups: FROM_6, minAge: 6 }),
                c("Snakes & Ladders", { ageGroups: FROM_6, minAge: 6 }),
                c("Sack Race", { ageGroups: FROM_6, minAge: 6, genderSeparated: true }),
                c("Slow Cycling", { ageGroups: FROM_6, minAge: 6 }),
                c("Tambola", { displayAgeGroups: "No age category specification" }),
                c("Treasure Hunt (Teams of 4)", {
                    ageGroups: FROM_6, minAge: 6, teamBased: true, teamSize: 4, numberOfWinners: 4,
                }),
                c("Tug of War (Teams of 6)", {
                    ageGroups: ["14-17", "18-35", "36-55", "56+"], minAge: 14, teamBased: true, teamSize: 6, numberOfWinners: 6,
                    genderSeparated: true, displayAgeGroups: "14-17, 18-35, 36-55, 56 & above",
                }),
            ],
        },
        {
            category: "Cultural",
            competitions: [
                c("Dance-Bollywood"),
                c("Dance-Classical"),
                c("Singing-Bollywood"),
                c("Singing-Classical"),
                c("Drawing", {
                    ageGroups: ["3-5", "6-9", "10-13", "14-17"], maxAge: 15, displayAgeGroups: "3-5, 6-9, 10-15",
                }),
                c("Fancy Dress", {
                    ageGroups: ["3-5", "6-9", "10-13", "14-17"], maxAge: 15, displayAgeGroups: "3-5, 6-9, 10-15",
                }),
                c("Master Chef (Cooking without fire)", {
                    ageGroups: ["10-13", "14-17"], minAge: 11, maxAge: 17, registrationRequired: true,
                    displayAgeGroups: "11-17",
                }),
                c("Master Chef", {
                    ageGroups: ["18-35", "36-55", "56+"], minAge: 18, registrationRequired: true,
                    displayAgeGroups: "18 & above",
                }),
                c("Ramp Walk", {
                    registrationRequired: true, displayAgeGroups: "No age category specification",
                }),
            ],
        },
    ];
})();
