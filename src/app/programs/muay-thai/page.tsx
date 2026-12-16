import { pageMetadata, staticPages } from "@/lib/seo";
import MuayThaiProgram from "@/components/sections/MuayThaiProgram";

const seoPage = staticPages.find(([path]) => path === "/programs/muay-thai")!;
export const metadata = pageMetadata(seoPage[0], seoPage[1], seoPage[2]);

export default function MuayThaiPage() {
  return <MuayThaiProgram />;
}
