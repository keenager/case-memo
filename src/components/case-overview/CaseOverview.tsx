import ClaimAddDialog from "@/components/case-overview/form/ClaimAddDialog";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { useOverview } from "@/store/case-overview";
import Claim from "./Claim";
import Decision from "./Decision";
import DeleteOverviewItem from "./DeleteOverviewItem";
import SelectResult from "./SelectResult";

export default ({ caseNumber }: { caseNumber: string }) => {
	const overviewList = useOverview((s) => s.overviewList);
	return (
		<div className="w-full p-1">
			<div className="text-center">{caseNumber} 사건 Overview</div>
			<Table className="table-fixed w-full min-w-[750px]">
				<TableHeader>
					<TableRow>
						<TableHead className="w-4/10">
							<div className="flex items-center gap-2">
								청구취지 <ClaimAddDialog />
							</div>
						</TableHead>
						<TableHead className="w-4/10">판단</TableHead>
						<TableHead className="w-1/10">주문</TableHead>
						<TableHead className="w-1/10"></TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{overviewList.map((overview, idx) => (
						<TableRow key={overview.id}>
							<TableCell>
								<Claim overview={overview} idx={idx} />
							</TableCell>
							<TableCell>
								<Decision overview={overview} idx={idx} />
							</TableCell>
							<TableCell>
								<SelectResult overview={overview} idx={idx} />
							</TableCell>
							<TableCell>
								<DeleteOverviewItem overview={overview} />
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	);
};
