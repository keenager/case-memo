// import type { Case } from "@/lib/hearing";

export default function CaseName({
	caseType,
	caseName,
}: {
	caseType: string;
	caseName: string;
}) {
	return (
		<>
			{caseType === "CRIMINAL" && <p className="text-sm">defendantSummary</p>}
			<p className="text-sm text-muted-foreground">{caseName}</p>
		</>
	);
}
