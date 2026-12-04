import { createFileRoute } from "@tanstack/react-router";
import MemoEditor from "@/components/editor/MemoEditor";
import MemoLayout, {
	type MemoLayoutProps,
} from "@/components/section-detail/MemoLayout";
import { SECTIONS } from "@/lib/constants/sections";
import { getCaseNumber, getMemo } from "@/lib/db/read";

export const Route = createFileRoute("/$caseId/principles-precedents")({
	loader: async ({ params }) => {
		const caseNumber = await getCaseNumber(Number(params.caseId));

		const loadedMemo = await getMemo({
			caseId: params.caseId,
			sectionCategory: "principles-precedents",
		});
		const contents = loadedMemo?.contents;

		return { caseNumber, contents };
	},
	component: RouteComponent,
});

function RouteComponent() {
	const props: MemoLayoutProps = {
		caseNumber: Route.useLoaderData().caseNumber,
		sectionName: SECTIONS["principles-precedents"].title,
	};

	return (
		<MemoLayout {...props}>
			<MemoEditor
				caseId={Route.useParams().caseId}
				sectionCategory="principles-precedents"
				contents={Route.useLoaderData().contents}
			/>
		</MemoLayout>
	);
}
