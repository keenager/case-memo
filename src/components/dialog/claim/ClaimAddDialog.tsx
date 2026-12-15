import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import SelectField from "@/components/dialog/fields/SelectField";
import MakeDialog from "@/components/dialog/MakeDialog";
import { Button } from "@/components/ui/button";
import { formattedDate } from "@/lib/date";
import TextField from "../fields/TextField";
import MoneyField from "./MoneyField";

export const MoneySchema = z
	.object({
		reliefCate: z.literal("money"),
		principal: z
			.number({
				error: (issue) =>
					issue.input === undefined
						? "숫자를 입력하세요."
						: "원금을 입력하세요.",
			})
			.positive("0 보다 큰 금액을 입력하세요."),
		interest: z.array(
			z.object({
				period: z.object(
					{
						from: z.date({ error: "날짜를 입력하세요." }),
						to: z.date({ error: "날짜를 입력하세요." }),
					},
					{ error: "기간을 입력하세요." },
				),
				rate: z.number({ error: "이율을 입력하세요." }),
			}),
		),
	})
	.superRefine((data, ctx) => {
		for (let i = 1; i < data.interest.length; i++) {
			const prevTo = data.interest[i - 1].period.to;
			const curFrom = data.interest[i].period.from;

			const result = formattedDate(prevTo).localeCompare(
				formattedDate(curFrom),
			);
			if (result >= 0) {
				ctx.addIssue({
					code: "custom",
					message: "앞 기간보다 더 뒤의 날짜를 선택하세요.",
					path: ["interest", i, "period", "from"],
				});
			}
		}
	});

export const PropertySchema = z.object({
	reliefCate: z.literal("property"),
	property: z.string({ error: "목적물을 입력하세요." }),
});

export const ClaimFormSchema = z.discriminatedUnion(
	"reliefCate",
	[MoneySchema, PropertySchema],
	{ error: "목록에서 유형을 선택하세요." },
);

export type ClaimFormType = z.infer<typeof ClaimFormSchema>;

const reliefItemList = [
	{ label: "금전 청구", value: "money" },
	{ label: "인도 청구", value: "property" },
] as const;

export default ({
	setClaim,
}: {
	setClaim: ReturnType<typeof useState<ClaimFormType>>[1];
}) => {
	const [open, setOpen] = useState(false);
	const form = useForm<ClaimFormType>({
		resolver: zodResolver(ClaimFormSchema),
		defaultValues: {
			reliefCate: undefined,
			interest: [{ period: { from: new Date(), to: new Date() }, rate: 5 }],
		},
		mode: "onChange",
	});
	const category = form.watch("reliefCate");

	const onSubmit = (data: ClaimFormType) => {
		setClaim(data);
		console.log(data);
		form.reset();
		setOpen(false);
	};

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
			>
				청구취지 추가
			</Button>
			<SelectField
				fieldInfo={{ name: "reliefCate", label: "청구 유형" }}
				form={form}
				itemList={[
					{ label: "청구 유형을 고르세요.", value: null },
					...reliefItemList,
				]}
			/>
			{category === "money" && <MoneyField form={form} />}
			{category === "property" && (
				<TextField
					fieldInfo={{ name: "property", label: "목적물" }}
					form={form}
				/>
			)}
		</MakeDialog>
	);
};
