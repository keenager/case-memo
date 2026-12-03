import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import NewCaseDialog from "@/components/dialog/NewCaseDialog";
import CaseList from "@/components/home_screen/CaseList";
import CourtSelect from "@/components/home_screen/CourtSelect";
import SearchByCaseName from "@/components/home_screen/SearchByCaseName";
import SearchByCaseNumber from "@/components/home_screen/SearchByCaseNumber";
import TodoList from "@/components/section-detail/TodoList";
import { Button } from "@/components/ui/button";
import type { SnakeCase } from "@/lib/camelize";
import { type Court, getCourtList } from "@/lib/court";
import { getDB } from "@/lib/db/db";
import { getCases } from "@/lib/db/read";
import { useDefaultCourt } from "@/store/settings";
import { useTodo } from "@/store/todo";

export const Route = createFileRoute("/")({
	loader: async () => {
		const db = await getDB();
		const courts: SnakeCase<Court>[] = await db.select("SELECT * FROM courts");
		const filteredCourts = getCourtList(courts);

		return {
			cases: await getCases(),
			courts: filteredCourts,
			// todoList: todoListWithOrder,
		};
	},
	component: Index,
});

function Index() {
	const { cases, courts } = Route.useLoaderData();

	// console.log("Loaded cases:", cases);
	const setSelectedCourtId = useDefaultCourt((state) => state.updateCourtId);
	const [searchNumber, setSearchNumber] = useState<string | undefined>(
		undefined,
	);
	const [searchName, setSearchName] = useState<string | undefined>(undefined);

	const todoList = useTodo((s) => s.todoList);

	return (
		<div className="p-2">
			<h1 className="text-center text-2xl">사건 메모</h1>
			<div className="my-2 flex justify-between">
				<div className="flex gap-1">
					<CourtSelect courts={courts} />
					<SearchByCaseNumber
						search={searchNumber}
						setSearch={setSearchNumber}
					/>
					<SearchByCaseName search={searchName} setSearch={setSearchName} />
					<Button
						onClick={() => {
							setSelectedCourtId("all");
							setSearchNumber(undefined);
							setSearchName(undefined);
						}}
					>
						초기화
					</Button>
				</div>
				<NewCaseDialog courts={courts} />
			</div>
			<CaseList
				cases={cases}
				courts={courts}
				search={{ byNumber: searchNumber, byName: searchName }}
			/>
			<div className="mt-3">
				할 일 목록
				{todoList && todoList.length > 0 && <TodoList todoList={todoList} />}
			</div>
		</div>
	);
}
