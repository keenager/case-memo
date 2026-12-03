import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "@tanstack/react-router";
import type { Editor } from "@tiptap/core";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import type z from "zod";
import { createUpdateTodo } from "@/lib/db/createUpdate";
import { handleError } from "@/lib/error";
import { TodoFormSchema, type TodoInFront } from "@/lib/todo/types";
import { useHearing } from "@/store/hearing";
import { setTodoList, useTodo } from "@/store/todo";

export const useTodoDialog = (
	editor: Editor,
	existingTodoId: string | undefined,
) => {
	const [open, setOpen] = useState(false);
	const caseId = Number(useParams({ strict: false }).caseId ?? 0);
	const hearingId = useHearing((s) => s.selectedId);
	const existingTodo = useTodo((s) => s.todoList)?.find(
		(t) => t.id.toString() === existingTodoId,
	);
	const { from, to } = editor.state.selection;
	const selectedText = editor.state.doc.textBetween(from, to);

	const form = useForm<z.infer<typeof TodoFormSchema>>({
		resolver: zodResolver(TodoFormSchema),
		defaultValues: {
			dueDate: new Date(),
			content: selectedText,
		},
		mode: "onChange",
	});

	const onSubmit = async (data: z.infer<typeof TodoFormSchema>) => {
		const newData: Omit<TodoInFront, "id"> = {
			...data,
			caseId,
			hearingId,
			isDone: false,
		};
		try {
			const result = await createUpdateTodo(newData, existingTodoId);

			const todoId = existingTodoId ?? String(result.lastInsertId as number);

			setTodoList([
				...(useTodo.getState().todoList ?? []),
				{
					...newData,
					id: +todoId,
				},
			]);

			editor
				.chain()
				.focus()
				.extendMarkRange("todoHighlight")
				.unsetTodoHighlight()
				.setTextSelection({ from, to })
				.setTodoHighlight({ todoId })
				.toggleTaskList()
				.setTextSelection(editor.state.selection.to)
				.run();
			setOpen(false);
			form.reset();
		} catch (error) {
			handleError(error);
			console.trace(error);
		}
	};

	useEffect(() => {
		form.reset({
			dueDate: existingTodoId ? existingTodo?.dueDate : new Date(),
			content: selectedText,
		});
	}, [form, selectedText, existingTodoId, existingTodo?.dueDate]);

	return { open, setOpen, form, onSubmit };
};
