import { createFileRoute } from "@tanstack/react-router";
import WelcomePage from "@/components/welcome-page";
import { PeopleQueryOptions } from "@/data-access/queries/people";


export const Route = createFileRoute("/(onboarding)/welcome")({
    component: WelcomePage,
    loader: async ({ context: { queryClient } }) => {        
        await queryClient.ensureQueryData(PeopleQueryOptions());        
    },
});