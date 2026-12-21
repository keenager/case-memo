import type React from "react";
import z from "zod";
import { formattedDate } from "@/lib/date";

export const MoneySchema = z
	.object({
		// claimType: z.literal("money"),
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
	// claimType: z.literal("property"),
	object: z.string({ error: "목적물을 입력하세요." }),
});

// export const ClaimFormSchema = z.discriminatedUnion(
// 	"claimType",
// 	[MoneySchema, PropertySchema],
// 	{ error: "목록에서 유형을 선택하세요." },
// );

// export type ClaimFormType = z.infer<typeof ClaimFormSchema>;

export const claimSchemaMap = {
	money: MoneySchema,
	property: PropertySchema,
};

export type MoneyFormType = z.infer<typeof MoneySchema>;
export type PropertyFormType = z.infer<typeof PropertySchema>;

export const claim = {
	money: "금전 청구",
	property: "목적물 인도 청구",
};
export type Claim = keyof typeof claim;

type ClaimFormMap = {
	money: MoneyFormType;
	property: PropertyFormType;
};
export type ClaimForm<T extends Claim = Claim> = ClaimFormMap[T];

export type ResultToClaim = {
	full: React.JSX.Element;
	part: React.JSX.Element;
	dismissal: React.JSX.Element;
};

export type Overview<T extends Claim = Claim> = T extends Claim
	? {
			id: number;
			claimType: T;
			claim: ClaimForm<T>;
			decision: ClaimForm<T> | undefined;
			result: keyof ResultToClaim | undefined;
		}
	: never;
