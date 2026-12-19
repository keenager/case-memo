import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "@/components/ui/toast";
import { setOverviewList, useOverview } from "@/store/case-overview";
import { createUpdateOverview } from "../db/createUpdate";
import { type ClaimForm, claimSchemaMap, type Overview } from "./types";

export default function useClaimForm(caseId: string | undefined) {
	const [open, setOpen] = useState(false);
	const selectedClaimType = useOverview((s) => s.selectedClaimType);

	const form = useForm<ClaimForm>({
		resolver: zodResolver(claimSchemaMap[selectedClaimType ?? "money"]),
		defaultValues: {
			principal: undefined,
			interest: [
				{ period: { from: new Date(), to: new Date() }, rate: undefined },
			],
			object: "",
		},
		mode: "onChange",
	});

	const onSubmit = async (data: ClaimForm) => {
		if (!caseId) {
			toast.add({
				title: "에러",
				description: "caseId를 불러오지 못했습니다.",
			});
			return;
		}
		if (selectedClaimType === null) {
			toast.add({
				title: "에러",
				description: "청구 유형을 선택하지 않았습니다.",
			});
			return;
		}

		const result = await createUpdateOverview({
			caseId: caseId,
			claimType: selectedClaimType,
			data,
		});
		if (!result?.lastInsertId) {
			return;
		}
		const newOne: Overview =
			selectedClaimType === "money"
				? {
						id: result.lastInsertId,
						claimType: "money",
						claim: data as ClaimForm<"money">,
						decision: undefined,
						result: undefined,
					}
				: {
						id: result.lastInsertId,
						claimType: "property",
						claim: data as ClaimForm<"property">,
						decision: undefined,
						result: undefined,
					};

		setOverviewList([...useOverview.getState().overviewList, newOne]);
		form.reset();
		setOpen(false);
	};

	return { open, setOpen, form, onSubmit };
}
