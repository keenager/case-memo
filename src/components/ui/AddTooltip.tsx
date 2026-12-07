import type { Side } from "@base-ui/react/internals/useAnchorPositioning";
import type { ReactElement } from "react";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";

export default function AddTooltip({
	side = "bottom",
	content,
	children,
}: {
	side?: Side;
	content: string;
	children: ReactElement;
}) {
	return (
		<Tooltip>
			<TooltipTrigger render={children} />
			<TooltipContent side={side}>{content}</TooltipContent>
		</Tooltip>
	);
}
