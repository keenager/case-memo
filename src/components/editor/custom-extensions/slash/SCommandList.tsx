import { zodResolver } from "@hookform/resolvers/zod";
import { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { DatePickField } from "@/components/dialog/fields/DatePickField";
import TextField from "@/components/dialog/fields/TextField";
import MakeDialog from "@/components/dialog/MakeDialog";
import { Button } from "@/components/ui/button";
import { formattedDate } from "@/lib/date";
import type { SCommandItem } from "./suggestion";

export type SCommandListProps = {
	items: SCommandItem[];
	command: (item: SCommandItem) => void;
};

export type SCommandListRef = {
	onKeyDown: (props: { event: KeyboardEvent }) => boolean;
};

export const SCommandList = forwardRef<SCommandListRef, SCommandListProps>(
	(props, ref) => {
		const [selectedIdx, setSelectedIdx] = useState(0);

		useEffect(() => {
			setSelectedIdx(0);
		}, [props.items]);

		useImperativeHandle(ref, () => ({
			onKeyDown: ({ event }) => {
				if (event.key === "ArrowRight") {
					setSelectedIdx((prev) => (prev + 1) % props.items.length);
					return true;
				} else if (event.key === "ArrowLeft") {
					setSelectedIdx(
						(prev) => (prev - 1 + props.items.length) % props.items.length,
					);
					return true;
				} else if (event.key === "Enter") {
					const title = props.items[selectedIdx].title;
					console.log("title: ", title);
					if (title === "증거") {
						document.getElementById("eviBtn")?.click();
					} else if (title === "서면") {
						document.getElementById("paperBtn")?.click();
					}
					return true;
				}
				return false;
			},
		}));

		return (
			<div className="z-50 min-w-50 overflow-hidden rounded-lg border border-gray-200 bg-white p-1 shadow-lg flex gap-1">
				{props.items.length === 0 && (
					<div className="px-3 py-2 text-sm text-gray-400">결과 없음</div>
				)}
				{props.items.map((item, idx) => {
					const commonProps = { props, selectedIdx };
					if (item.title === "증거") {
						return (
							<AddEvidenceDialog
								key={item.title}
								thisIdx={idx}
								{...commonProps}
							/>
						);
					} else if (item.title === "서면") {
						return (
							<AddPaperDialog key={item.title} thisIdx={idx} {...commonProps} />
						);
					} else {
						return null;
					}
				})}
			</div>
		);
	},
);

const AddEvidenceDialog = ({
	props,
	thisIdx,
	selectedIdx,
}: {
	props: SCommandListProps;
	thisIdx: number;
	selectedIdx: number;
}) => {
	const [open, setOpen] = useState(false);

	const EviSchema = z.object({
		eviName: z.string().min(1, { error: "증거 이름을 입력하세요." }),
	});
	const form = useForm<z.infer<typeof EviSchema>>({
		resolver: zodResolver(EviSchema),
		mode: "onChange",
	});
	const onSubmit = (data: z.infer<typeof EviSchema>) => {
		const item = props.items[thisIdx];
		props.command({ ...item, data });
	};
	const dialogProps = {
		open,
		setOpen,
		onSubmit: form.handleSubmit(onSubmit),
	};
	return (
		<MakeDialog title="증거 추가" {...dialogProps}>
			<Button
				id="eviBtn"
				variant={thisIdx === selectedIdx ? "default" : "outline"}
			>
				{props.items[thisIdx].title}
			</Button>
			<TextField fieldInfo={{ name: "eviName", label: "증거" }} form={form} />
		</MakeDialog>
	);
};

const AddPaperDialog = ({
	props,
	thisIdx,
	selectedIdx,
}: {
	props: SCommandListProps;
	thisIdx: number;
	selectedIdx: number;
}) => {
	const [open, setOpen] = useState(false);
	const PaperSchema = z.object({
		paperDate: z.date({ error: "날짜를 입력하세요." }),
	});
	const form = useForm<z.infer<typeof PaperSchema>>({
		resolver: zodResolver(PaperSchema),
		mode: "onChange",
	});
	const onSubmit = (data: z.infer<typeof PaperSchema>) => {
		const item = props.items[thisIdx];
		props.command({
			...item,
			data: { paperDate: formattedDate(data.paperDate) },
		});
	};
	const dialogProps = {
		open,
		setOpen,
		onSubmit: form.handleSubmit(onSubmit),
	};
	return (
		<MakeDialog title="서면 추가" {...dialogProps}>
			<Button
				id="paperBtn"
				variant={thisIdx === selectedIdx ? "default" : "outline"}
			>
				{props.items[thisIdx].title}
			</Button>
			<DatePickField
				fieldInfo={{ name: "paperDate", label: "서면의 날짜" }}
				form={form}
			/>
		</MakeDialog>
	);
};
