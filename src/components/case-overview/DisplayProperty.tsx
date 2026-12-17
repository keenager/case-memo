import type { PropertyFormType } from "@/lib/case-overview/types";

export default ({ property }: { property: PropertyFormType }) => {
	return <div>목적물: {property.object}</div>;
};
