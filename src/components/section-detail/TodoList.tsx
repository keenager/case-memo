import { Link, useParams } from "@tanstack/react-router";
import { cn } from "cn";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import { diffDays, formattedDate } from "@/lib/date";
import { createUpdateTodo } from "@/lib/db/createUpdate";
import { handleError } from "@/lib/error";
import type { TodoInFrontWithInfo } from "@/lib/todo/types";
import { setSelectedId } from "@/store/hearing";
import { setTodoList, useTodo } from "@/store/todo";
import DeleteTodo from "./DeleteTodo";

type Props = {
	todoList: TodoInFrontWithInfo[] | null | undefined;
};

export default function TodoList({ todoList }: Props) {
	return (
		<ol className="list-decimal list-inside pl-3">
			{todoList && todoList.length > 0 ? (
				todoList.map((t) => <TodoItem key={t.id} todo={t} />)
			) : (
				<p>아직 없음</p>
			)}
		</ol>
	);
}

const TodoItem = ({ todo }: { todo: TodoInFrontWithInfo }) => {
	const { caseId } = useParams({ strict: false });
	const [isDone, setIsDone] = useState(!!todo.isDone);
	// const hearingList = useHearing((s) => s.hearingList);
	// 최상위 라우터에서 새로고침을 하면 hearingList를 다시 불러오지 않기 때문에(loader가 하위 라우터에 있음) 문제가 생김. -> fixed.
	// const idx = hearingList.findIndex((h) => h.id === todo.hearingId);
	const changeHandler = async (val: boolean) => {
		const updatedTodo = { ...todo, isDone: val };
		try {
			await createUpdateTodo(updatedTodo, todo.id.toString());
			const prevList = useTodo.getState().todoList ?? [];
			const newList = prevList.toSpliced(
				prevList.indexOf(todo),
				1,
				updatedTodo,
			);
			setTodoList(newList);
			setIsDone(val);
		} catch (error) {
			handleError(error);
		}
	};
	const caseInfo = caseId ? "" : `[${todo.caseNumber} ${todo.caseName}]`;
	const dDay = diffDays(new Date(), todo.dueDate);
	const dueInfo = `${formattedDate(todo.dueDate)}까지(${dDay ? `D-${dDay}` : "D-day"})`;

	return (
		<li>
			<Field
				orientation="horizontal"
				className="inline-flex w-auto align-middle"
			>
				<Checkbox
					id={`checkbox-${todo.id}`}
					name={`checkbox-${todo.id}`}
					checked={isDone}
					onCheckedChange={changeHandler}
				/>
				<FieldLabel htmlFor={`checkbox-${todo.id}`}>
					<Link
						to="/$caseId/hearings/$hearingId"
						params={{
							caseId: String(todo.caseId),
							hearingId: String(todo.hearingId),
						}}
						search={{ hearingOrder: todo.hearingOrder }}
						onClick={() => {
							setSelectedId(todo.hearingId);
						}}
						className={cn(
							"underline decoration-sky-500 decoration-2 underline-offset-4",
							dDay === 0 ? "text-red-500" : "",
							isDone && "line-through",
						)}
					>
						{`${caseInfo} ${dueInfo}: ${todo.content}`}
					</Link>
				</FieldLabel>
				<DeleteTodo todo={todo} />
			</Field>
		</li>
	);
};
