import type { ErrorComponentProps } from "@tanstack/react-router";

export function DefaultCatchBoundary({ error }: ErrorComponentProps) {
    return (
        <div className="min-w-0 flex-1 p-4 flex flex-col justify-center gap-2">            
            <h1 className="text-xl font-bold">Server Error</h1>
            <p className="text-muted-foreground">Oops! Something went wrong</p>
            <p className="text-muted-foreground">
                We encountered an unexpected error. This should be resolved shortly.
            </p>

            <div className="max-w-3xl inline-block bg-muted/50 backdrop-blur-sm rounded-lg px-6 py-2 my-3 border border-border/50">
                <code className="text-sm font-mono text-muted-foreground">
                    <p>{error.name}</p>
                    <p>{error.message}</p>
                </code>
            </div>

            <p className="text-sm text-muted-foreground pb-2">
                If the problem persists, please contact our support team
            </p>
        </div>
    );
}
