import { create } from "zustand";
import type { Claim, Overview } from "@/lib/case-overview/types";

type State = {
	overviewList: Overview<Claim>[];
	selectedClaimType: Claim | null;
};

export const useOverview = create<State>(() => ({
	overviewList: [],
	selectedClaimType: null,
}));

export const setOverviewList = (newList: Overview<Claim>[]) => {
	useOverview.setState({ overviewList: newList });
};

export const setSelectedClaimType = (newType: Claim | null) => {
	useOverview.setState({ selectedClaimType: newType });
};
