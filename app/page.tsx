import { Suspense } from "react";
import PageContent from "./_PageContent";
import LoadingSpinner from "@/components/atoms/LoadingSpinner";

// I prefer to keep the server page as it is a server page, and not a client page.
// And separate client content to any other client component as we may need this to be server for any future purpose such as SEO.
export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <Suspense fallback={<LoadingSpinner />}>
        <PageContent />
      </Suspense>
    </div>
  );
}
