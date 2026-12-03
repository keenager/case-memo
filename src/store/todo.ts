import { create } from "zustand";
import type { TodoInFrontWithInfo } from "@/lib/todo/types";

type State = {
	todoList: TodoInFrontWithInfo[] | null;
	// todoWithInfoList: TodoInFrontWithInfo[] | null;
};

export const useTodo = create<State>(() => ({
	todoList: null,
	// todoWithInfoList: null,
}));

export const setTodoList = (newList: TodoInFrontWithInfo[] | null) =>
	useTodo.setState({ todoList: newList });

// export const setTodoWithInfoList = (newList: TodoInFrontWithInfo[] | null) =>
// 	useTodo.setState({ todoWithInfoList: newList });
