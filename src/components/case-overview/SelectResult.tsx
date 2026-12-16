import { Circle, Triangle, X } from "lucide-react";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

export default function () {
	const items = {
		full: <Circle />,
		part: <Triangle />,
		dismissal: <X />,
	};
	const keys = Object.keys(items) as (keyof typeof items)[];
	return (
		<Select items={items}>
			<SelectTrigger>
				<SelectValue />
			</SelectTrigger>
			<SelectContent className="min-w-3 w-fit">
				{keys.map((key) => (
					<SelectItem key={key} value={key} className="">
						{items[key]}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	);
}
