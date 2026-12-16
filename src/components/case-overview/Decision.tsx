import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	type Claim,
	type MoneyFormType,
	MoneySchema,
	type Overview,
} from "@/lib/case-overview/types";
import { setOverviewList, useOverview } from "@/store/case-overview";
import MoneyField from "../dialog/claim/MoneyField";
import MakeDialog from "../dialog/MakeDialog";
import { DisplayMoney } from "./CaseOverview";

export default function Decision({
	overview,
	idx,
}: {
	overview: Overview<Claim>;
	idx: number;
}) {
	const [propertyDecision, setPropertyDecision] = useState("");
	const onSave = () => {
		const newList = [...useOverview.getState().overviewList];
		const targetOverview = newList[idx] as Overview<"property">;
		targetOverview.decision = { object: propertyDecision };
		setOverviewList(newList);
	};

	switch (overview.claimType) {
		case "money":
			if (overview.decision) {
				return <DisplayMoney money={overview.decision} />;
			} else {
				return <AddDecisionAgainstMoneyClaim idx={idx} />;
			}
		case "property":
			if (overview.decision) {
				return <div>{overview.decision.object}</div>;
			} else {
				return (
					<div className="flex">
						<Input
							onChange={(e) => setPropertyDecision(e.currentTarget.value)}
						/>
						<Button onClick={onSave}>저장</Button>
					</div>
				);
			}
	}
}

const AddDecisionAgainstMoneyClaim = ({ idx }: { idx: number }) => {
	const [open, setOpen] = useState(false);
	const form = useForm<MoneyFormType>({
		resolver: zodResolver(MoneySchema),
		defaultValues: {
			interest: [{ period: { from: new Date(), to: new Date() }, rate: 5 }],
		},
		mode: "onChange",
	});
	const currentList = useOverview((s) => s.overviewList);
	const onSubmit = (data: MoneyFormType) => {
		const targetOverview = currentList[idx];
		targetOverview.decision = data;
		const newList = currentList.toSpliced(idx, 1, targetOverview);
		setOverviewList(newList);
		setOpen(false);
		form.reset();
	};

	const props = {
		open,
		setOpen,
		onSubmit: form.handleSubmit(onSubmit, (error) => {
			console.log(error);
		}),
		title: "금전 청구에 대한 판단",
	};

	return (
		<MakeDialog {...props}>
			<Button>추가</Button>
			<MoneyField form={form} />
		</MakeDialog>
	);
};
