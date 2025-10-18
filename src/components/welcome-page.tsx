// React
import { Suspense } from "react";

// Data access
import { useSuspenseQuery } from "@tanstack/react-query";
import { PeopleQueryOptions } from "@/data-access/queries/people";

export default function WelcomePage() {

  return (
    <div className="p-6">
      <Suspense fallback={<p className="text-gray-500 animate-pulse">Loading...</p>}>
          <FormContent />
      </Suspense>
    </div>
  );
}


function FormContent() {
  const { data: people } = useSuspenseQuery(PeopleQueryOptions());
  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">People</h2>

      <div>
          {people?.map((item) => (
            <p><span>Name: </span><span>{item.name}</span></p>
          ))}
      </div>
    </div>
  );
}