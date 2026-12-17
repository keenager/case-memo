import type { Claim, Overview } from "@/lib/case-overview/types";
import DisplayMoney from "./DisplayMoney";
import DisplayProperty from "./DisplayProperty";

export default ({ overview }: { overview: Overview<Claim> }) => {
	/* <p>청구 유형: {overview.claimType}</p> */
	switch (overview.claimType) {
		case "money":
			return <DisplayMoney money={overview.claim} />;
		case "property":
			return (
				<div>
					{/* <span>청구 취지:</span> */}
					<DisplayProperty property={overview.claim} />
				</div>
			);
		default:
			break;
	}
};
