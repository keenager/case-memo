import type { Overview, PropertyFormType } from "@/lib/case-overview/types";
import PropertyInput from "./form/PropertyInput";

export default ({
	property,
	idx,
	target,
}: {
	property: PropertyFormType;
	idx: number;
	target: Exclude<keyof Overview, "id" | "claimType" | "result">;
}) => {
	return (
		<div className="flex justify-between items-center">
			<div>목적물: {property.object}</div>
			<PropertyInput idx={idx} target={target} property={property} />
		</div>
	);
};
