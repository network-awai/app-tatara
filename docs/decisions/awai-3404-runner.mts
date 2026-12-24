// Does the runner part of Tatara stay? (AWAI-3404), as an input of `evaluateDesignDecision` in
// com-junkawasaki/west-manifest docs/process-cycle/ontology/design-decision-policy.mts.
// The weights come from that policy. The result and what follows from it: awai-3404-runner.md.
const features = { physicalPresence: false, legalOrContract: false, realMoney: false, thirdPartyImpact: false };
const criteria = ["verified-goal-throughput", "reversibility", "canonical-source-alignment", "impact-containment", "operational-simplicity", "cost-performance"] as const;
type Row = readonly [id: string, title: string, scores: readonly [number, number, number, number, number, number], evidence: readonly string[]];

const rule = "com-junkawasaki/west-manifest docs/process-cycle/ontology/rules.data.mts awai-ci-execution-plane-2026-12-16 (owner decision)";
const rows: readonly Row[] = [
  ["replace-keep-core", "The Awai VM plane carries all CI. Coordinator, runner and device app are not continued; the verdict and quorum library stays as it is, for a later use that needs two independent signatures", [8, 9, 9, 8, 9, 9],
    [rule, "no part of awai-os or network-awai-apex has carried a tatara/ci status since 2026-11-26; the pull requests carry awai-vm/* now", "nothing is deleted, so the services can be started again from this repository"]],
  ["second-plane", "Tatara runs beside the Awai VM plane as a second plane", [4, 7, 3, 5, 2, 3],
    [rule, "both coordinator addresses gave no answer on 2026-12-25; its Linux VM runner was retired with ADR-0011; a phone could not isolate the network of a job (AWAI-4227, 2026-11-29)"]],
  ["archive-all", "Archive the repository together with the library", [6, 6, 8, 7, 9, 8],
    ["the library is the only tested code here that decides a result from several signed verdicts; archiving gains nothing and stops its OSDK projection"]],
];

export const decision = {
  decisionId: "awai-3404.tatara-runner", question: "Does the runner part of Tatara stay, now that CI runs on the Awai VM plane?",
  scope: "codex:AWAI-3404", criteriaSetId: "design-default@2026-12-18.2",
  options: rows.map(([id, title]) => ({ id, title, gate: { features } })),
  scores: rows.flatMap(([optionId, , scores, evidence]) => criteria.map((criterionId, i) => ({ optionId, criterionId, score: scores[i]!, evidence: [...evidence] }))),
  hold: false, observedAt: "2026-12-24T22:50:00Z", secretsLogged: false, mutatesPort8788: false,
} as const;
