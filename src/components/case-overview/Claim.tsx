import type { Claim, Overview } from "@/lib/case-overview/types";
import DisplayMoney from "./DisplayMoney";
import DisplayProperty from "./DisplayProperty";
// import ClaimAddDialog from "./dialog/ClaimAddDialog";

export default ({
	overview,
	idx,
}: {
	overview: Overview<Claim>;
	idx: number;
}) => {
	switch (overview.claimType) {
		case "money":
			return <DisplayMoney money={overview.claim} idx={idx} target="claim" />;

		case "property":
			return (
				<DisplayProperty property={overview.claim} idx={idx} target="claim" />
			);
	}
};
