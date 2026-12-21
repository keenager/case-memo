import { zodResolver } from "@hookform/resolvers/zod";
import { Pencil } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import MakeDialog from "@/components/dialog/MakeDialog";
import { Button } from "@/components/ui/button";
import {
	type MoneyFormType,
	MoneySchema,
	type Overview,
} from "@/lib/case-overview/types";
import { createUpdateOverview } from "@/lib/db/createUpdate";
import { setOverviewList, useOverview } from "@/store/case-overview";
import MoneyField from "./MoneyField";

type Props = {
	idx: number;
	target: Exclude<keyof Overview, "id" | "claimType" | "result">;
	money?: MoneyFormType;
};

//여기서는 무조건 UPDATE 처리임. INSERT는 청구취지 추가 버튼에서만.
export default function MoneyDialog({ idx, target, money }: Props) {
	const [open, setOpen] = useState(false);
	const form = useForm<MoneyFormType>({
		resolver: zodResolver(MoneySchema),
		defaultValues: {
			principal: undefined,
			interest: [
				{ period: { from: new Date(), to: new Date() }, rate: undefined },
			],
		},
		mode: "onSubmit",
	});
	const onSubmit = async (data: MoneyFormType) => {
		const result = await createUpdateOverview({
			overviewId: useOverview.getState().overviewList[idx].id,
			target,
			data,
		});
		if (!result?.rowsAffected) {
			return;
		}
		const newList = useOverview.getState().overviewList.map((ov, index) => {
			if (index === idx) {
				const newOv = { ...ov };
				newOv[target] = data;
				return newOv;
			} else {
				return ov;
			}
		});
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
			<Button
				variant="ghost"
				onClick={() => {
					money && form.reset(money, { keepDefaultValues: false });
				}}
			>
				<Pencil size={12} />
			</Button>
			<MoneyField form={form} />
		</MakeDialog>
	);
}
