import { Circle, Triangle, X } from "lucide-react";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import type { Claim, Overview, ResultToClaim } from "@/lib/case-overview/types";
import { createUpdateOverview } from "@/lib/db/createUpdate";
import { setOverviewList, useOverview } from "@/store/case-overview";

const ITEMS: ResultToClaim = {
	full: <Circle />,
	part: <Triangle />,
	dismissal: <X />,
};

export default function ({
	overview,
	idx,
}: {
	overview: Overview<Claim>;
	idx: number;
}) {
	const resultTypes = Object.keys(ITEMS) as (keyof ResultToClaim)[];

	const changeHandler = async (value: keyof typeof ITEMS | null) => {
		if (!value) {
			return;
		}
		const result = await createUpdateOverview({
			overviewId: overview.id,
			target: "result",
			data: value,
		});
		if (!result?.rowsAffected) {
			return;
		}
		const newList = useOverview.getState().overviewList.map((ov, index) => {
			if (index === idx) {
				return { ...ov, result: value };
			} else {
				return ov;
			}
		});
		setOverviewList(newList);
	};

	return (
		<Select
			items={ITEMS}
			value={overview.result ?? null}
			onValueChange={changeHandler}
		>
			<SelectTrigger>
				<SelectValue />
			</SelectTrigger>
			<SelectContent className="min-w-3 w-fit">
				{resultTypes.map((type) => (
					<SelectItem key={type} value={type}>
						{ITEMS[type]}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	);
}
