# Tatara の runner は続けない。検証の部品だけ残す（AWAI-3404、2026-12-25）

CI は Awai VM の上で動く。Tatara の coordinator、runner、端末アプリは続けない。
署名つきの判定を突き合わせる部品（`packages/tatara-core`）は残す。

## 理由

- owner の決定（2026-12-16、`awai-ci-execution-plane-2026-12-16`）で、所有 4 組織の CI は Awai VM・Awai network・Awai OS の上で動かすことになった。正本は west-manifest の `docs/process-cycle/ontology/ci-execution-plane-policy.mts`、実行は awai-os の `awai-repo-ci.mts`（AWAI-4465）。
- `tatara/ci` の status は、network-awai-apex では 2026-11-26 が最後。いまの PR には `awai-vm/*` が付く。
- runner の前提だった Linux VM は ADR-0011 で退役した。スマートフォンでは job の通信を隔離できなかった（AWAI-4227、2026-11-29 の測定）。
- coordinator の以前の住所 2 つは、2026-12-25 に応答しなかった。

## 選択肢と点数

入力は [`awai-3404-runner.mts`](awai-3404-runner.mts)。重みは west-manifest の `design-decision-policy.mts`（`design-default@2026-12-18.2`）で、ここでは決めない。

| 選択肢 | 点 |
|---|---:|
| Awai VM に任せ、検証の部品だけ残す | **138** |
| リポジトリごと保管庫に移す | 113 |
| 2 つ目の CI として並べて動かす | 67 |

結果は `agent-executes`、owner の確認は不要。入力の digest は `0f016538ee720768c5b1fdb6de4af3cf2576e09dd67d5332e118ff7f3310240f`。

## 続けないことで失うもの

| Tatara の性質 | Awai VM での扱い |
|---|---|
| step はネットワークなしで動く | 同じ。step は `--network none`、依存の取得だけ許す |
| runner に GitHub の資格情報を渡さない | 同じ |
| 2 台の一致で結果を決める | ない。Awai VM は 1 台の実行と記録（receipt）で決める。必要になったら `tatara-core` の判定を使う |

## しないこと

- コードも、21mbp に残る minter の鍵・台帳・設定も消さない。鍵の廃棄は owner の作業。
- Mac mini の VM や emulator を止めない。
- 他の課題の行き先は決めない。推論の移行（AWAI-3413）と kekkai（AWAI-3414）は CI ではないので、この決定の外にある。

## 元に戻す条件

独立した 2 つの署名がないと受け入れられない成果物（たとえば公開する OS の画像）が出て、Awai VM の記録だけでは足りないと分かったとき。そのときは `tatara-core` を Awai VM の receipt の上に載せる案から始める。
