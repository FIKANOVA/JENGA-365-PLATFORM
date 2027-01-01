import { defineField, defineType } from "sanity";

export const partnerType = defineType({
    name: "partner",
    title: "Partner",
    type: "document",
    fields: [
        defineField({
            name: "name",
            title: "Organization Name",
            type: "string",
            placeholder: "e.g. Standard Chartered Bank or Kenya Forest Service",
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: "slug",
            title: "Slug",
            type: "slug",
            options: { source: "name", maxLength: 96 },
        }),
        defineField({
            name: "logo",
            title: "Logo",
            type: "image",
            options: { hotspot: true },
        }),
        defineField({
            name: "tier",
            title: "Partnership Tier",
            type: "string",
            options: {
                list: [
                    { title: "Platinum", value: "platinum" },
                    { title: "Gold", value: "gold" },
                    { title: "Silver", value: "silver" },
                    { title: "Bronze", value: "bronze" },
                    { title: "Community", value: "community" },
                ],
            },
            initialValue: "community",
        }),
        defineField({
            name: "website",
            title: "Website",
            type: "url",
            placeholder: "https://...",
        }),
        defineField({
            name: "description",
            title: "Description",
            type: "text",
            rows: 3,
            placeholder: "e.g. Strategic partner supporting Trees for Tries and youth leadership.",
        }),
        defineField({
            name: "contactEmail",
            title: "Contact Email",
            type: "string",
        }),
        defineField({
            name: "isPublished",
            title: "Published",
            type: "boolean",
            description: "Publish only after the separate public artwork approval is recorded.",
            initialValue: false,
        }),
        defineField({
            name: "approvedForPublic",
            title: "Public artwork approved",
            type: "boolean",
            description: "Requires a recorded permission decision under FIK-25.",
            initialValue: false,
        }),
        defineField({
            name: "permissionReference",
            title: "Permission reference",
            type: "string",
            description: "Opaque reference to the separate rights decision. Do not enter private evidence here.",
        }),
    ],
    preview: {
        select: { title: "name", subtitle: "tier", media: "logo" },
    },
});
