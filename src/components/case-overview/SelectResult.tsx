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

export default function ({
	overview,
	idx,
}: {
	overview: Overview<Claim>;
	idx: number;
}) {
	const items: ResultToClaim = {
		full: <Circle />,
		part: <Triangle />,
		dismissal: <X />,
	};
	const resultTypes = Object.keys(items) as (keyof ResultToClaim)[];

	const changeHandler = async (value: keyof typeof items | null) => {
		if (!value) {
			return;
		}
		const result = await createUpdateOverview({
			overviewId: overview.id,
			target: "result",
			data: value,
		});
		if (!result) {
			return;
		}
		const newList = [...useOverview.getState().overviewList];
		newList[idx].result = value;
		setOverviewList(newList);
	};

	return (
		<Select items={items} value={overview.result} onValueChange={changeHandler}>
			<SelectTrigger>
				<SelectValue />
			</SelectTrigger>
			<SelectContent className="min-w-3 w-fit">
				{resultTypes.map((type) => (
					<SelectItem key={type} value={type}>
						{items[type]}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	);
}
