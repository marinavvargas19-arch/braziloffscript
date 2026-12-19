import AuthorPage, { authorMetadata } from "@/components/author-page";

export const metadata = authorMetadata("es");
export default function Page() { return <AuthorPage locale="es" />; }
