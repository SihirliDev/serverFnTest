import { Outlet } from "@tanstack/react-router";
import { ErrorBoundary } from "react-error-boundary";
import { DefaultCatchBoundary } from "./default-catch-boundary";

export default function OnboardingLayout() {
    return (
        <div>
            <header>Onboarding Layout header</header>
            <ErrorBoundary
                FallbackComponent={({ error, resetErrorBoundary }) => (
                    <DefaultCatchBoundary error={error} reset={resetErrorBoundary} />
                )}
            >
                <Outlet />
            </ErrorBoundary>
        </div>
    );
}
