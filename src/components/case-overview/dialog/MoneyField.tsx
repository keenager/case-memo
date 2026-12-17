import type { Matcher } from "react-day-picker";
import { type UseFormReturn, useFieldArray } from "react-hook-form";
import { Button } from "@/components/ui/button";
import type { MoneyFormType } from "@/lib/case-overview/types";
import { DatePickField } from "../../dialog/fields/DatePickField";
import NumberField from "../../dialog/fields/NumberField";

export default ({ form }: { form: UseFormReturn<MoneyFormType> }) => {
	const { fields, append, remove } = useFieldArray({
		name: "interest",
		control: form.control,
	});

	const handleAddInterest = () => {
		const currentValues = form.getValues("interest");
		const lastDate = currentValues[currentValues.length - 1].period.to;

		let nextDate: Date;
		if (lastDate) {
			nextDate = new Date(lastDate);
			nextDate.setDate(lastDate.getDate() + 1);
		} else {
			nextDate = new Date();
		}

		append({ period: { from: nextDate, to: nextDate }, rate: 5 });
	};

	return (
		<div className="flex flex-col gap-3">
			<NumberField
				fieldInfo={{ name: "principal", label: "원금" }}
				form={form}
			/>
			{fields.map((field, idx) => {
				const prevEndDate =
					idx > 0 ? form.watch(`interest.${idx - 1}.period`).to : undefined;
				let disabled: Matcher | Matcher[] | undefined;
				if (prevEndDate) {
					const newStartDate = new Date(prevEndDate);
					newStartDate.setDate(prevEndDate.getDate() + 1);
					disabled = {
						before: newStartDate,
					};
				}

				return (
					<div key={field.id} className="ml-3 flex items-end gap-1">
						<div className="flex gap-1">
							<div className="flex-3/4">
								<DatePickField
									fieldInfo={{
										name: `interest.${idx}.period`,
										label: `기간${idx + 1}`,
									}}
									form={form}
									mode="range"
									disabled={disabled}
								/>
							</div>
							<div className="flex-1/4">
								<NumberField
									fieldInfo={{
										name: `interest.${idx}.rate`,
										label: "이율(%)",
									}}
									form={form}
								/>
							</div>
						</div>
						<Button
							type="button"
							variant="destructive"
							onClick={() => {
								remove(idx);
							}}
						>
							삭제
						</Button>
					</div>
				);
			})}
			<Button type="button" onClick={handleAddInterest} className="ml-3">
				이자 추가
			</Button>
		</div>
	);
};
