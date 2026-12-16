import { FieldError } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { setSelectedClaimType, useOverview } from "@/store/case-overview";

export default () => {
	const selectedClaimType = useOverview((s) => s.selectedClaimType);
	const itemList = [
		{ label: "청구 유형을 고르세요.", value: null },
		{ label: "금전 청구", value: "money" },
		{ label: "인도 청구", value: "property" },
	];

	return (
		<div className="flex flex-col gap-3">
			<Label htmlFor="selectClaimType">청구 유형</Label>
			<Select
				items={itemList}
				value={selectedClaimType}
				onValueChange={(value) => {
					setSelectedClaimType(value);
				}}
			>
				<SelectTrigger id="selectClaimType" aria-invalid={!selectedClaimType}>
					<SelectValue />
				</SelectTrigger>
				<SelectContent alignItemWithTrigger={true}>
					<SelectGroup>
						{itemList.map((item) => (
							<SelectItem key={item.value} value={item.value}>
								{item.label}
							</SelectItem>
						))}
					</SelectGroup>
				</SelectContent>
			</Select>
			{!selectedClaimType && (
				<FieldError errors={[{ message: "유형을 선택해야 합니다." }]} />
			)}
		</div>
	);
};
