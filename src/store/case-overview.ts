import { create } from "zustand";
import type { Overview } from "@/components/case-overview/CaseOverview";
import type {
	ClaimFormType,
	MoneyFormType,
	PropertyFormType,
} from "@/lib/case-overview/schema";

type State = {
	overviewList: (Overview<MoneyFormType> | Overview<PropertyFormType>)[];
};

export const useOverview = create<State>(() => ({ overviewList: [] }));

export const setOverviewList = (newList: Overview<ClaimFormType>[]) => {
	useOverview.setState({ overviewList: newList });
};
