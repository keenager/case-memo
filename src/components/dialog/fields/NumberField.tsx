import { Controller, type UseFormReturn } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Props = {
	fieldInfo: { name: string; label: string };
	form: UseFormReturn<any>;
};

export default function ({ fieldInfo, form }: Props) {
	return (
		<Controller
			key={fieldInfo.name}
			name={fieldInfo.name}
			control={form.control}
			render={({ field, fieldState }) => (
				<Field data-invalid={fieldState.invalid}>
					<FieldLabel htmlFor={field.name}>{fieldInfo.label}</FieldLabel>
					<Input
						{...field}
						id={fieldInfo.name}
						type="text"
						inputMode="numeric"
						value={
							typeof field.value === "number"
								? (field.value as number).toLocaleString("ko-KR")
								: ""
						}
						onChange={(e) => {
							const raw = e.target.value.replaceAll(",", "").trim();
							if (raw === "") {
								field.onChange(undefined);
								return;
							}
							const num = Number(raw);
							if (!Number.isNaN(num)) field.onChange(num);
						}}
						aria-invalid={fieldState.invalid}
					/>
					{fieldState.invalid && <FieldError errors={[fieldState.error]} />}
				</Field>
			)}
		/>
	);
}
