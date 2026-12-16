import type { UseFormReturn } from "react-hook-form";
import MakeDialog from "@/components/dialog/MakeDialog";
import { Button } from "@/components/ui/button";
import type { ClaimForm, MoneyFormType } from "@/lib/case-overview/types";
import useClaimForm from "@/lib/case-overview/useClaimForm";
import { setOverviewList, useOverview } from "@/store/case-overview";
import TextField from "../fields/TextField";
import MoneyField from "./MoneyField";
import SelectClaimType from "./SelectClaimType";

export default () => {
	const { open, setOpen, form, onSubmit } = useClaimForm();
	const selectedClaimType = useOverview((s) => s.selectedClaimType);

	const props = {
		open,
		setOpen,
		title: "청구취지 추가",
		onSubmit: form.handleSubmit(
			(data) => {
				onSubmit(data);
				setOverviewList([
					...useOverview.getState().overviewList,
					selectedClaimType === "money"
						? {
								claimType: "money",
								claim: data as ClaimForm<"money">,
								decision: undefined,
								result: undefined,
							}
						: {
								claimType: "property",
								claim: data as ClaimForm<"property">,
								decision: undefined,
								result: undefined,
							},
				]);
			},
			(error) => {
				console.log(error);
			},
		),
	};

	return (
		<MakeDialog {...props}>
			<Button
				onClick={() => {
					form.reset();
				}}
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
