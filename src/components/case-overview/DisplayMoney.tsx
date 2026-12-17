import type { MoneyFormType } from "@/lib/case-overview/types";
import { formattedDate } from "@/lib/date";

export default ({ money }: { money: MoneyFormType }) => {
	return (
		<div>
			<p>원금: {money.principal}</p>
			<div>
				이자:{" "}
				{money.interest.map((interest) => (
					<p key={formattedDate(interest.period.from)}>
						{formattedDate(interest.period.from)}부터{" "}
						{formattedDate(interest.period.to)}까지 연 {interest.rate}%
					</p>
				))}
			</div>
		</div>
	);
};
