import { getPeopleFromDB } from "@/server-functions/get-people";
import { queryOptions } from "@tanstack/react-query";

const fetchPeople = async () => {
    const { data, error } = await getPeopleFromDB();

    if (error) throw error;

    if (!data) {
        return [];
    }

    return data;    
};

export const PeopleQueryOptions = () =>
    queryOptions({
        queryKey: ["people"],
        queryFn: () => fetchPeople(),
        staleTime: Infinity, // Data rarely changes, can be set to Infinity.
        gcTime: 1000 * 60 * 60 * 24, // Keep in cache for 1 day (Garbage Collection)        
    });
