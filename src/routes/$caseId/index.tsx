import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ClaimAddDialog, {
	type ClaimFormType,
} from "@/components/dialog/claim/ClaimAddDialog";
import {
	Card,
	CardAction,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { formattedDate } from "@/lib/date";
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
	const [claim, setClaim] = useState<ClaimFormType>();

	return (
		<div className="w-full p-1">
			<div className="text-center">{caseNumber} 사건 Overview</div>
			<Card>
				<CardHeader>
					<CardTitle>청구취지</CardTitle>
					<CardAction>
						<ClaimAddDialog setClaim={setClaim} />
					</CardAction>
				</CardHeader>
				<CardContent>
					<p>청구 유형: {claim?.reliefCate}</p>
					{claim?.reliefCate === "money" && (
						<div>
							<p>청구 취지:</p>
							<p>원금: {claim.principal}</p>
							<p>
								이자:{" "}
								{claim.interest.map((interest) => (
									<p key={interest.period.from.toDateString()}>
										{formattedDate(interest.period.from)}부터{" "}
										{formattedDate(interest.period.to)}까지 연 {interest.rate}%
									</p>
								))}
							</p>
						</div>
					)}
					{claim?.reliefCate === "property" && (
						<div>
							<span>청구 취지:</span>
							<span>목적물: {claim.property}</span>
						</div>
					)}
				</CardContent>
			</Card>
		</div>
	);
}
