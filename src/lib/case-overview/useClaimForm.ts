import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useOverview } from "@/store/case-overview";
import { type ClaimForm, claimSchemaMap } from "./types";

export default () => {
	const [open, setOpen] = useState(false);
	const selectedClaimType = useOverview((s) => s.selectedClaimType);
	const form = useForm<ClaimForm>({
		resolver: zodResolver(claimSchemaMap[selectedClaimType ?? "money"]),
		defaultValues: {
			interest: [{ period: { from: new Date(), to: new Date() }, rate: 5 }],
		},
		mode: "onChange",
	});

	const onSubmit = (data: ClaimForm) => {
		// setClaim(data);
		console.log(data);
		form.reset();
		setOpen(false);
	};

	return { open, setOpen, form, onSubmit };
};
