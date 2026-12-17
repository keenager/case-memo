import { useParams } from "@tanstack/react-router";
import type { UseFormReturn } from "react-hook-form";
import MakeDialog from "@/components/dialog/MakeDialog";
import { Button } from "@/components/ui/button";
import type { MoneyFormType } from "@/lib/case-overview/types";
import useClaimForm from "@/lib/case-overview/useClaimForm";
import { useOverview } from "@/store/case-overview";
import TextField from "../../dialog/fields/TextField";
import MoneyField from "./MoneyField";
import SelectClaimType from "./SelectClaimType";

export default () => {
	const { caseId } = useParams({ strict: false });
	const { open, setOpen, form, onSubmit } = useClaimForm(caseId);
	const selectedClaimType = useOverview((s) => s.selectedClaimType);

	const props = {
		open,
		setOpen,
		title: "청구취지 추가",
		onSubmit: form.handleSubmit(onSubmit, (error) => {
			console.log(error);
		}),
	};

	return (
		<MakeDialog {...props}>
			<Button
				onClick={() => {
					form.reset();
				}}
				size={"sm"}
			>
				청구취지 추가
			</Button>
			<SelectClaimType />
			{selectedClaimType === "money" && (
				<MoneyField form={form as UseFormReturn<MoneyFormType>} />
			)}
			{selectedClaimType === "property" && (
				<TextField
					fieldInfo={{ name: "object", label: "목적물" }}
					form={form}
				/>
			)}
		</MakeDialog>
	);
};
