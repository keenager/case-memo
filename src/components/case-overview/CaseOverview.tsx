import ClaimAddDialog from "@/components/dialog/claim/ClaimAddDialog";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import type { MoneyFormType } from "@/lib/case-overview/types";
import { formattedDate } from "@/lib/date";
import { useOverview } from "@/store/case-overview";
import Decision from "./Decision";
import SelectResult from "./SelectResult";

export default ({ caseNumber }: { caseNumber: string }) => {
	const overviewList = useOverview((s) => s.overviewList);
	return (
		<div className="w-full p-1">
			<div className="text-center">{caseNumber} 사건 Overview</div>
			<Table className="table-fixed w-full">
				<TableHeader>
					<TableRow>
						<TableHead className="w-4/9">청구취지</TableHead>
						<TableHead className="w-4/9">판단</TableHead>
						<TableHead className="w-1/9">주문</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{overviewList.map((overview, idx) => (
						<TableRow
							key={
								overview.claimType === "money"
									? overview.claimType +
										overview.claim.principal +
										overview.claim.interest
									: overview.claimType + overview.claim.object
							}
						>
							<TableCell className="break-all">
								<p>청구 유형: {overview.claimType}</p>
								{overview.claimType === "money" && (
									<DisplayMoney money={overview.claim} />
								)}
								{overview.claimType === "property" && (
									<div>
										<span>청구 취지:</span>
										<span>목적물: {overview.claim.object}</span>
									</div>
								)}
							</TableCell>
							<TableCell className="break-all">
								<Decision overview={overview} idx={idx} />
							</TableCell>
							<TableCell className="break-all">
								<SelectResult />
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
			<ClaimAddDialog />
		</div>
	);
};

export const DisplayMoney = ({ money }: { money: MoneyFormType }) => {
	return (
		<div>
			<p>청구 취지:</p>
			<p>원금: {money.principal}</p>
			<div>
				이자:{" "}
				{money.interest.map((interest) => (
					<p key={interest.period.from.toDateString()}>
						{formattedDate(interest.period.from)}부터{" "}
						{formattedDate(interest.period.to)}까지 연 {interest.rate}%
					</p>
				))}
			</div>
		</div>
	);
};
