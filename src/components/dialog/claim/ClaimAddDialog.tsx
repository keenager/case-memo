import type { UseFormReturn } from "react-hook-form";
import SelectField from "@/components/dialog/fields/SelectField";
import MakeDialog from "@/components/dialog/MakeDialog";
import { Button } from "@/components/ui/button";
import type { MoneyFormType } from "@/lib/case-overview/schema";
import useClaimForm from "@/lib/case-overview/useClaimForm";
import { setOverviewList, useOverview } from "@/store/case-overview";
import TextField from "../fields/TextField";
import MoneyField from "./MoneyField";

export default () => {
	const { open, setOpen, form, onSubmit } = useClaimForm();
	const category = form.watch("claimType");

	const props = {
		open,
		setOpen,
		title: "청구취지 추가",
		onSubmit: form.handleSubmit(
			(data) => {
				onSubmit(data);
				setOverviewList([
					...useOverview.getState().overviewList,
					data.claimType === "money"
						? {
								claim: data,
								claimType: data.claimType,
								decision: undefined,
								result: undefined,
							}
						: {
								claimType: "property",
								claim: data,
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
			<SelectField
				fieldInfo={{ name: "claimType", label: "청구 유형" }}
				form={form}
				itemList={[
					{ label: "청구 유형을 고르세요.", value: null },
					{ label: "금전 청구", value: "money" },
					{ label: "인도 청구", value: "property" },
				]}
			/>
			{category === "money" && (
				<MoneyField form={form as UseFormReturn<MoneyFormType>} />
			)}
			{category === "property" && (
				<TextField
					fieldInfo={{ name: "property", label: "목적물" }}
					form={form}
				/>
			)}
		</MakeDialog>
	);
};
