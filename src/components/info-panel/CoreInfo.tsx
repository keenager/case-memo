import type { CamelCase } from "@/lib/camelize";
import type { CaseInDB } from "@/lib/case";
import BadgeCaseType from "../ui/BadgeCaseType";
import CaseName from "./CaseName";

export default function CoreInfo({
	selectedCase: { caseType, caseName, caseNumber },
}: {
	selectedCase: CamelCase<CaseInDB>;
}) {
	return (
		<div className="p-4 space-y-1.5">
			<div className="flex items-center gap-2">
				<BadgeCaseType caseType={caseType} />
				<span className="font-semibold text-sm">{caseNumber}</span>
			</div>
			{/* 사건명 */}
			<CaseName caseType={caseType} caseName={caseName} />
		</div>
	);
}
