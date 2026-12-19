import type { MoneyFormType, Overview } from "@/lib/case-overview/types";
import { formattedDate } from "@/lib/date";
import MoneyDialog from "./form/MoneyDialog";

export default (props: {
	money: MoneyFormType;
	idx: number;
	target: Exclude<keyof Overview, "id" | "claimType" | "result">;
}) => {
	return (
		<div className="flex justify-between items-center">
			<div>
				<p>원금: {props.money.principal}</p>
				<div>
					이자:{" "}
					{props.money.interest.map((interest) => (
						<p key={formattedDate(interest.period.from)}>
							{formattedDate(interest.period.from)}부터{" "}
							{formattedDate(interest.period.to)}까지 연 {interest.rate}%
						</p>
					))}
				</div>
			</div>
			<MoneyDialog {...props} />
		</div>
	);
};
