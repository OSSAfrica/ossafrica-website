import { readFileSync } from "node:fs";
import vm from "node:vm";
import { describe, expect, it } from "vitest";

type Call = { tab: string; range?: string; method: string; args: unknown[] };

const FILES = ["volunteer-applications.gs", "volunteer-dashboard.gs"];

/** Runs setupDashboard against a pretend Sheet and records what it does. */
function run({
	headings,
	dashboard,
}: {
	headings?: string[];
	dashboard?: string;
} = {}) {
	const calls: Call[] = [];
	const chain = (
		answers: Record<string, unknown>,
		tab: string,
		range?: string,
	) => {
		const proxy: unknown = new Proxy(
			{},
			{
				get:
					(_, method: string) =>
					(...args: unknown[]) => {
						calls.push({ tab, range, method, args });
						const answer = answers[method];
						if (typeof answer === "function") return answer(...args);
						return method in answers ? answer : proxy;
					},
			},
		);
		return proxy;
	};
	const context = vm.createContext({
		console: { log() {} },
		SpreadsheetApp: {},
		Charts: { ChartType: {} },
	});
	for (const file of FILES)
		vm.runInContext(readFileSync(`apps-script/${file}`, "utf8"), context);
	const HEADERS: string[] = vm.runInContext("HEADERS", context);
	const sheet = (name: string, title = "") =>
		chain(
			{
				getMaxRows: 1000,
				getMaxColumns: 26,
				getLastRow: title ? 5 : 0,
				getSheetId: 42,
				getBandings: [],
				getCharts: [],
				getProtections: [],
				getConditionalFormatRules: [],
				getFilter: null,
				getRange: (...at: unknown[]) =>
					chain(
						{
							getValues: [headings ?? HEADERS],
							getValue: title,
							getColumn: at[1],
						},
						name,
						at.join(),
					),
			},
			name,
		);
	const tabs: Record<string, unknown> = {
		"Website applications": sheet("applications"),
		...(dashboard && { Dashboard: sheet("dashboard", dashboard) }),
	};
	const builders = chain({}, "builder");
	Object.assign(context.SpreadsheetApp, {
		openById: () => ({
			getSheetByName: (name: string) => tabs[name] ?? null,
			insertSheet: () => sheet("dashboard"),
			setActiveSheet() {},
			moveActiveSheet() {},
			getUrl: () => "",
		}),
		WrapStrategy: {},
		BorderStyle: {},
		ProtectionType: {},
		newDataValidation: () => builders,
		newConditionalFormatRule: () => builders,
	});
	const start = () => vm.runInContext("setupDashboard()", context);
	return { calls, start, context };
}

const changes = (calls: Call[]) =>
	calls.filter(({ method, tab }) => tab !== "builder" && !/^get/.test(method));

describe("the volunteer Sheet's dashboard script", () => {
	it("only formats the applications tab, never its contents", () => {
		const { calls, start } = run();
		start();
		const used = new Set(
			calls.filter((c) => c.tab === "applications").map((c) => c.method),
		);
		expect(used.size).toBeGreaterThan(10);
		for (const method of used)
			expect(method).toMatch(
				/^(get\w+|setFrozen\w+|setTabColor|setFont\w+|setVerticalAlignment|setHorizontalAlignment|setWrapStrategy|applyRowBanding|set(Header|First|Second)RowColor|setBackground|setRowHeight|setColumnWidth|setNumberFormat|setDataValidation|setConditionalFormatRules|createFilter)$/,
			);
	});

	it("points each formula at the right column", () => {
		const { context } = run();
		const formulas = vm.runInContext("dashboardFormulas(42)", context);
		expect(formulas.B6).toContain("!B2:B)");
		expect(formulas.C6).toBe(`=COUNTIF('Website applications'!M2:M,"New")`);
		expect(formulas.B10).toContain("select B, E where M = 'New' order by A");
		expect(formulas.B50).toContain("!D2:D");
		expect(formulas.E58).toContain("!F2:F");
		expect(formulas.B38).toContain("-49");
		expect(formulas.B45).toMatch(/-0$/);
	});

	it("changes nothing if a column was moved", () => {
		const { calls, start } = run({ headings: ["Email"] });
		expect(start).toThrow(/Nothing was changed/);
		expect(changes(calls)).toEqual([]);
	});

	it("leaves someone else's Dashboard tab alone but rebuilds its own", () => {
		const other = run({ dashboard: "My own numbers" });
		expect(other.start).toThrow(/did not make/);
		expect(changes(other.calls)).toEqual([]);
		expect(run({ dashboard: "Volunteer applications" }).start).not.toThrow();
	});
});
