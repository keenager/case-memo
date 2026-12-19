import type { Claim, Overview } from "@/lib/case-overview/types";
import DisplayMoney from "./DisplayMoney";
import DisplayProperty from "./DisplayProperty";
import MoneyDialog from "./form/MoneyDialog";
import PropertyInput from "./form/PropertyInput";

export default function Decision({
	overview,
	idx,
}: {
	overview: Overview<Claim>;
	idx: number;
}) {
	switch (overview.claimType) {
		case "money":
			return overview.decision ? (
				<DisplayMoney money={overview.decision} idx={idx} target="decision" />
			) : (
				<MoneyDialog idx={idx} target="decision" />
			);

		case "property":
			return overview.decision ? (
				<DisplayProperty
					property={overview.decision}
					idx={idx}
					target="decision"
				/>
			) : (
				<PropertyInput idx={idx} target="decision" />
			);
	}
}
