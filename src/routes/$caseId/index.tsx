import { createFileRoute } from "@tanstack/react-router";
import CaseOverview from "@/components/case-overview/CaseOverview";
import { getCaseNumber } from "@/lib/db/read";

export const Route = createFileRoute("/$caseId/")({
	loader: async ({ params }) => {
		const caseNumber = await getCaseNumber(Number(params.caseId));
		return { caseNumber };
	},
	component: RouteComponent,
});

function RouteComponent() {
	const { caseNumber } = Route.useLoaderData();

	return <CaseOverview caseNumber={caseNumber} />;
}
