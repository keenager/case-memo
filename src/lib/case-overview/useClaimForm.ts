import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
	ClaimFormSchema,
	type ClaimFormType,
} from "@/lib/case-overview/schema";

export default () => {
	const [open, setOpen] = useState(false);
	const form = useForm<ClaimFormType>({
		resolver: zodResolver(ClaimFormSchema),
		defaultValues: {
			claimType: undefined,
			interest: [{ period: { from: new Date(), to: new Date() }, rate: 5 }],
		},
		mode: "onChange",
	});

	const onSubmit = (data: ClaimFormType) => {
		// setClaim(data);
		console.log(data);
		form.reset();
		setOpen(false);
	};

	return { open, setOpen, form, onSubmit };
};
