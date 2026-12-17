import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import MakeDialog from "@/components/dialog/MakeDialog";
import { Button } from "@/components/ui/button";
import { type MoneyFormType, MoneySchema } from "@/lib/case-overview/types";
import { createUpdateOverview } from "@/lib/db/createUpdate";
import { setOverviewList, useOverview } from "@/store/case-overview";
import MoneyField from "./MoneyField";

export default function DecisionAddToMoneyClaim({ idx }: { idx: number }) {
	const [open, setOpen] = useState(false);
	const form = useForm<MoneyFormType>({
		resolver: zodResolver(MoneySchema),
		defaultValues: {
			interest: [{ period: { from: new Date(), to: new Date() }, rate: 5 }],
		},
		mode: "onChange",
	});
	const onSubmit = async (data: MoneyFormType) => {
		const result = await createUpdateOverview({
			overviewId: useOverview.getState().overviewList[idx].id,
			target: "decision",
			data,
		});
		if (!result) {
			return;
		}
		const newList = [...useOverview.getState().overviewList];
		newList[idx].decision = data;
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
}
