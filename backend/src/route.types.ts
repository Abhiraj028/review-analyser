import z from "zod";

export const routeSchema = z.object({
    link: z.url()
});