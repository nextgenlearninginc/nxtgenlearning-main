import { Skeleton } from "@/components/ui/skeleton";

/** Shown while a page is loading. */
export default function Loading() {
  return (
    <div className="container min-h-[70vh] py-14 sm:py-20" aria-busy="true">
      <span className="sr-only">Loading</span>
      <Skeleton className="h-14 w-full max-w-xl" />
      <Skeleton className="mt-4 h-14 w-3/4 max-w-md" />
      <Skeleton className="mt-8 h-6 w-full max-w-lg" />
      <Skeleton className="mt-3 h-6 w-2/3 max-w-sm" />
    </div>
  );
}
