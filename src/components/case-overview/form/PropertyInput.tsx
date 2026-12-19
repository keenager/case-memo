import { zodResolver } from "@hookform/resolvers/zod";
import { Pencil } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import TextField from "@/components/dialog/fields/TextField";
import MakeDialog from "@/components/dialog/MakeDialog";
import { Button } from "@/components/ui/button";
import {
	type Overview,
	type PropertyFormType,
	PropertySchema,
} from "@/lib/case-overview/types";
import { createUpdateOverview } from "@/lib/db/createUpdate";
import { setOverviewList, useOverview } from "@/store/case-overview";

//여기서는 무조건 UPDATE 처리임. INSERT는 청구취지 추가 버튼에서만.
export default ({
	idx,
	target,
	property,
}: {
	idx: number;
	target: Exclude<keyof Overview, "id" | "claimType" | "result">;
	property?: PropertyFormType;
}) => {
	const [open, setOpen] = useState(false);
	const form = useForm<PropertyFormType>({
		resolver: zodResolver(PropertySchema),
		defaultValues: property ?? { object: "" },
		mode: "onChange",
	});
	const onSubmit = async (data: PropertyFormType) => {
		const result = await createUpdateOverview({
			overviewId: useOverview.getState().overviewList[idx].id,
			target: target,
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
		title: "목적물 수정",
		open,
		setOpen,
		onSubmit: form.handleSubmit(onSubmit, (error) => {
			console.log(error);
		}),
	};
	return (
		<MakeDialog {...props}>
			<Button variant="ghost">
				<Pencil size={12} />
			</Button>
			<TextField form={form} fieldInfo={{ label: "목적물", name: "object" }} />
		</MakeDialog>
	);
};
