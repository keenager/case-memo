import { createFileRoute } from "@tanstack/react-router";
import CaseOverview from "@/components/case-overview/CaseOverview";
import { getCaseNumber, readOverviews } from "@/lib/db/read";
import { setOverviewList } from "@/store/case-overview";

export const Route = createFileRoute("/$caseId/")({
	loader: async ({ params }) => {
		const caseNumber = await getCaseNumber(Number(params.caseId));
		const overviewList = await readOverviews(Number(params.caseId));
		return { caseNumber, overviewList };
	},
	component: RouteComponent,
});

function RouteComponent() {
	const { caseNumber, overviewList } = Route.useLoaderData();
	setOverviewList(overviewList);

	return <CaseOverview caseNumber={caseNumber} />;
}
