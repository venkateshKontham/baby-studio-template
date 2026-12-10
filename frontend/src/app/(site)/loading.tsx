import { Spinner } from "@/components/feedback/feedback";

export default function Loading() {
  return (
    <div className="container-page flex min-h-[50vh] items-center justify-center">
      <Spinner label="Loading page" />
    </div>
  );
}
