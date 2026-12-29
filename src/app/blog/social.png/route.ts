import { socialImage } from "@/lib/social-image";

export const dynamic = "force-static";

export function GET() {
    return socialImage("Writing", "Notes on software engineering\nand what I’m learning.");
}
