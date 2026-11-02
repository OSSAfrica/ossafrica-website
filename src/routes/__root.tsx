import { createRootRoute } from "@tanstack/react-router";
import MainLayout from "@/components/layout/MainLayout";
import ErrorPage from "@/components/shared/ErrorPage";
import NotFound from "@/components/shared/NotFound";

export const Route = createRootRoute({
	component: MainLayout,
	errorComponent: ErrorPage,
	notFoundComponent: NotFound,
});
