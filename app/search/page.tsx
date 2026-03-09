import { Suspense } from "react";
import { Metadata } from "next";
import SearchClient from "./SearchClient";

export const metadata: Metadata = {
  title: "Search — WW2 Archive",
  description: "Search the WW2 Archive for events, people, operations, equipment, and more.",
};

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto px-4 lg:px-8 py-8 text-center">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      }
    >
      <SearchClient />
    </Suspense>
  );
}

