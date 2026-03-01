export type Preset = {
  id: string;
  name: string;
  description: string;
  tagIds: string[];
  field: string;
};

export type PresetField = {
  name: string;
  presets: Preset[];
};

export const presetFields: PresetField[] = [
  {
    name: "Webアプリ開発",
    presets: [
      {
        id: "web-fullstack",
        name: "フルスタック新規開発",
        description:
          "Next.jsでゼロからWebアプリを構築する場合の完全セット。UIデザイン・実装・レビューの全工程をカバーし、Orchestratorで探索→計画→実装→コミットのフローを管理する。",
        tagIds: ["designer", "coder", "reviewer", "orchestrator", "nextjs-stack", "typescript-strict", "code-style"],
        field: "Webアプリ開発",
      },
      {
        id: "web-frontend",
        name: "フロントエンド特化",
        description:
          "UIの構築に集中したい場合。Designerのデザイン原則に従いながら、Reactのベストプラクティスでコンポーネントを実装する。バックエンドは既存のものを利用する前提。",
        tagIds: ["designer", "coder", "nextjs-stack", "react-rules", "code-style"],
        field: "Webアプリ開発",
      },
      {
        id: "web-prototype",
        name: "プロトタイプ / MVP",
        description:
          "素早く動くものを作りたい場合の最小セット。厳格な型チェックやレビューは省略し、デザインと実装に集中する。ハッカソンやPoC向け。",
        tagIds: ["designer", "coder", "nextjs-stack"],
        field: "Webアプリ開発",
      },
      {
        id: "web-landing",
        name: "LP / マーケティングサイト",
        description:
          "ランディングページや企業サイトなど、見た目重視の静的ページを作る場合。デザインルールと日本語対応を中心に構成。",
        tagIds: ["designer", "coder", "nextjs-stack", "code-style", "japanese-comments"],
        field: "Webアプリ開発",
      },
    ],
  },
  {
    name: "API / バックエンド",
    presets: [
      {
        id: "api-development",
        name: "API開発",
        description:
          "REST API や tRPC エンドポイントの開発に特化。型安全性を厳格に保ちつつ、エラーハンドリングのパターンを統一する。UIは含まない。",
        tagIds: ["coder", "typescript-strict", "error-handling", "testing-rules", "code-style"],
        field: "API / バックエンド",
      },
      {
        id: "api-with-review",
        name: "API開発（レビュー付き）",
        description:
          "本番運用を見据えたAPI開発。Reviewerがセキュリティ（SQLインジェクション、XSS）とパフォーマンス（N+1クエリ）を確認する。",
        tagIds: ["coder", "reviewer", "typescript-strict", "error-handling", "testing-rules", "code-style"],
        field: "API / バックエンド",
      },
    ],
  },
  {
    name: "品質改善 / リファクタリング",
    presets: [
      {
        id: "quality-review",
        name: "コードレビュー",
        description:
          "既存コードの品質チェックに特化。Reviewerの観点（セキュリティ、パフォーマンス、型安全性、アクセシビリティ）でコードを精査する。",
        tagIds: ["reviewer", "typescript-strict", "code-style"],
        field: "品質改善 / リファクタリング",
      },
      {
        id: "quality-refactor",
        name: "リファクタリング",
        description:
          "既存コードの構造改善。Orchestratorで計画的に進め、Reviewerで品質を担保する。命名規則・ファイル構成・型定義の統一に重点。",
        tagIds: ["reviewer", "orchestrator", "typescript-strict", "code-style", "react-rules"],
        field: "品質改善 / リファクタリング",
      },
      {
        id: "quality-testing",
        name: "テスト追加",
        description:
          "テストが不足しているプロジェクトにテストを追加する。TDDのフローに従い、Vitest / Playwright / Testing Library を活用。",
        tagIds: ["coder", "testing-rules", "typescript-strict", "error-handling"],
        field: "品質改善 / リファクタリング",
      },
    ],
  },
  {
    name: "チーム開発",
    presets: [
      {
        id: "team-standard",
        name: "チーム標準セット",
        description:
          "チームで開発する際の規約を網羅。Git規約・コードスタイル・TypeScript規約・日本語コメントで統一ルールを定義する。",
        tagIds: ["orchestrator", "git-conventions", "code-style", "typescript-strict", "japanese-comments"],
        field: "チーム開発",
      },
      {
        id: "team-full",
        name: "チーム開発フルセット",
        description:
          "新規プロジェクトをチームで立ち上げる場合の最大構成。全エージェント＋全ルールを含み、開発プロセス全体をカバーする。",
        tagIds: [
          "designer", "coder", "reviewer", "orchestrator",
          "nextjs-stack", "react-rules", "typescript-strict",
          "git-conventions", "testing-rules", "code-style",
          "japanese-comments", "error-handling",
        ],
        field: "チーム開発",
      },
      {
        id: "team-onboarding",
        name: "新メンバー向けガイド",
        description:
          "プロジェクトに新しく参加するメンバーが、コーディング規約とワークフローを素早く理解するためのセット。",
        tagIds: ["orchestrator", "nextjs-stack", "code-style", "git-conventions", "japanese-comments"],
        field: "チーム開発",
      },
    ],
  },
  {
    name: "デザインシステム",
    presets: [
      {
        id: "design-system",
        name: "UIコンポーネント設計",
        description:
          "shadcn/uiベースのデザインシステムを構築する場合。Designerのデザイン原則に従い、再利用可能なコンポーネント群を設計する。",
        tagIds: ["designer", "coder", "react-rules", "code-style"],
        field: "デザインシステム",
      },
      {
        id: "design-migration",
        name: "UIリニューアル",
        description:
          "既存UIをモダンなデザインに刷新する場合。Orchestratorで段階的に移行し、Reviewerで既存機能の破壊がないか確認する。",
        tagIds: ["designer", "coder", "reviewer", "orchestrator", "react-rules"],
        field: "デザインシステム",
      },
    ],
  },
  {
    name: "個人開発 / 学習",
    presets: [
      {
        id: "solo-minimal",
        name: "ソロ開発ミニマル",
        description:
          "個人で素早く開発したい場合の最小構成。実装と基本ルールのみ。レビューやGit規約は省略し、スピード重視。",
        tagIds: ["coder", "nextjs-stack", "typescript-strict"],
        field: "個人開発 / 学習",
      },
      {
        id: "solo-with-quality",
        name: "ソロ開発（品質重視）",
        description:
          "個人開発でも品質を担保したい場合。テストとエラーハンドリングを含め、後から保守しやすいコードを書く。",
        tagIds: ["coder", "reviewer", "nextjs-stack", "typescript-strict", "testing-rules", "error-handling", "code-style"],
        field: "個人開発 / 学習",
      },
      {
        id: "learning",
        name: "学習・チュートリアル",
        description:
          "新しい技術を学ぶ際に。日本語コメントで丁寧に説明を付けながらコードを書き、Orchestratorで段階的に理解を深める。",
        tagIds: ["coder", "orchestrator", "nextjs-stack", "japanese-comments"],
        field: "個人開発 / 学習",
      },
    ],
  },
];
