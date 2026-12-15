import { useNavigate, useParams } from "@tanstack/react-router";
import type { CamelCase } from "@/lib/camelize";
import type { CaseInDB } from "@/lib/case";
import BadgeCaseType from "../ui/BadgeCaseType";
import CaseName from "./CaseName";

export default function CoreInfo({
	selectedCase: { caseType, caseName, caseNumber },
}: {
	selectedCase: CamelCase<CaseInDB>;
}) {
	const navi = useNavigate();
	const caseId = useParams({ strict: false }).caseId;
	return (
		<div className="p-4 space-y-1.5">
			<div className="flex items-center gap-2">
				<BadgeCaseType caseType={caseType} />
				<button
					type="button"
					className="cursor-pointer"
					onClick={() => {
						if (caseId) navi({ to: "/$caseId", params: { caseId } });
						else return;
					}}
				>
					{caseNumber}
				</button>
			</div>
			{/* 사건명 */}
			<CaseName caseType={caseType} caseName={caseName} />
		</div>
	);
}
