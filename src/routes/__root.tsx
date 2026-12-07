import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { useEffect } from "react";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { readTodos } from "@/lib/db/read";
import { setTodoList } from "@/store/todo";

export const Route = createRootRoute({
	loader: async () => {
		const loadedTodoList = await readTodos();
		return { loadedTodoList };
	},
	shouldReload: true,
	component: RootLayout,
});

function RootLayout() {
	const { loadedTodoList } = Route.useLoaderData();

	useEffect(() => {
		setTodoList(loadedTodoList);
	}, [loadedTodoList]);

	return (
		<TooltipProvider>
			<div className="mx-3 flex flex-col h-screen">
				{/* Navi */}
				<div className="p-2 shrink-0 flex gap-2">
					<Link to="/" className="[&.active]:font-bold">
						Home
					</Link>{" "}
					<Link to="/about" className="[&.active]:font-bold">
						About
					</Link>
				</div>
				<hr />
				{/* Main Content */}
				<Outlet />
				<Toaster />
				<TanStackRouterDevtools />
			</div>
		</TooltipProvider>
	);
}
