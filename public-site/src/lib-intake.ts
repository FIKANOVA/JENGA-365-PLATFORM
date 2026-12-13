export const tracks = {
    youth: { label: "Youth and athletes", fields: ["Full name", "Age bracket", "Education level", "Primary sports", "School or club", "Interest"], optional: "Guardian email" },
    mentors: { label: "Mentors and alumni", fields: ["Name", "Profession", "Expertise", "Monthly availability"], optional: "Sporting background" },
    institutions: { label: "Schools and sports organisations", fields: ["Organisation", "Category", "Location", "Desired collaboration", "Proposed dates"] },
    sponsors: { label: "Corporate and circularity partners", fields: ["Company", "Partnership type", "Sustainability goals"] },
} as const;
