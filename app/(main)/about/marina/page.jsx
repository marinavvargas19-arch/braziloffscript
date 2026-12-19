import AuthorPage, { authorMetadata } from "@/components/author-page";

export const metadata = authorMetadata("en");
export default function Page() { return <AuthorPage locale="en" />; }
