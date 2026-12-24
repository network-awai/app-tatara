# app-tatara

Awai の分散 CI/CD アプリ。GitHub Actions に依存せず、複数の runner が同じ job を実行し、署名付き verdict の quorum で結果を確定する。Murakumo から独立したアプリで、Murakumo は差し替え可能な provider の一つ。

> **状態（2026-12-25）: CI としては続けない。** 所有組織の CI は Awai VM の上で動く（awai-os の `awai-repo-ci.mts`、AWAI-4465）。
> 残すのは、署名つきの判定を突き合わせる `packages/tatara-core` だけ。coordinator、runner、端末アプリのコードは記録として置く。
> 決定と理由: [docs/decisions/awai-3404-runner.md](docs/decisions/awai-3404-runner.md)

## 正本

- 設計書: [awai-os docs/otehon/ci-app-20261117.md](https://github.com/network-awai/awai-os/blob/main/docs/otehon/ci-app-20261117.md)(追跡: Linear AWAI-3016)
- 元になる ADR: `kotoba-lang/murakumo` ADR-0001(coordinator、lease、runner DID、verdict quorum、CAS、outbox、capability-based CD)
- 名前は owner 決定(2026-11-17)。未決の項目は設計書 9 章 Q1, Q2, Q4〜Q10。

## 構成(提案)

| path | 役割 |
|---|---|
| `apps/tatara` | UI(閲覧・承認)。静的配信のみ |
| `packages/tatara-core` | RunRequest / verdict / quorum / CD policy の純粋ロジック(`.cljc`) |
| `packages/tatara-coordinator` | broker・outbox・CAS・HTTP API（AWAI-3407、source 実装済み）。end-user app とは別ロールのサービス |
| `packages/tatara-runner` | T2 runner（Linux VM）。snapshot の取得、pipeline の照合、argv の実行、artifact と verdict の提出（AWAI-3409、source 実装済み）|
| `packages/provider-murakumo` | provider port の Murakumo 実装 |
| `packages/provider-awai-device` | Awai OS の Tauri / Android 端末での runner・承認 |

## 守る制約

- アプリの origin は静的配信のみ。リクエスト時のアプリ処理は持たない。
- 外部サービスへの操作は、操作ごとの新しい承認の後だけ行う。共有 runtime `kotoba.app.client-runtime.v1` を使い、承認ロジックを複製しない。
- 端末の無人 runner と同意契約の関係は未決(設計書 6.3、Q2)。決定までは実装しない。
