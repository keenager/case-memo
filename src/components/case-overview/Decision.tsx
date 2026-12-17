import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Claim, Overview } from "@/lib/case-overview/types";
import { createUpdateOverview } from "@/lib/db/createUpdate";
import { setOverviewList, useOverview } from "@/store/case-overview";
import DisplayMoney from "./DisplayMoney";
import DisplayProperty from "./DisplayProperty";
import DecisionAddToMoneyClaim from "./dialog/DecisionAddAgainstMoneyClaim";

export default function Decision({
	overview,
	idx,
}: {
	overview: Overview<Claim>;
	idx: number;
}) {
	const [propertyDecision, setPropertyDecision] = useState("");
	const onPropertySave = async () => {
		await createUpdateOverview({
			overviewId: useOverview.getState().overviewList[idx].id,
			target: "decision",
			data: { object: propertyDecision },
		});
		const newList = [...useOverview.getState().overviewList];
		const targetOverview = newList[idx] as Overview<"property">;
		targetOverview.decision = { object: propertyDecision };
		setOverviewList(newList);
	};

	switch (overview.claimType) {
		case "money":
			if (overview.decision) {
				return <DisplayMoney money={overview.decision} />;
			} else {
				return <DecisionAddToMoneyClaim idx={idx} />;
			}
		case "property":
			if (overview.decision) {
				return <DisplayProperty property={overview.decision} />;
			} else {
				return (
					<div className="flex">
						<Input
							onChange={(e) => setPropertyDecision(e.currentTarget.value)}
						/>
						<Button onClick={onPropertySave}>저장</Button>
					</div>
				);
			}
	}
}
