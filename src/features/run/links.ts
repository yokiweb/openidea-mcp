/** Re-exported from the shared parser so run output consumers and tests keep their imports. */
export * from "@/platform/outputLinks";

import type { OutputLink } from "@/platform/outputLinks";

/** 本地 MyBatis `Parameters:` 行链接：点击还原语句并打开 SQL 控制台（上游无此能力）。 */
export type MybatisLink = { kind: "mybatis"; start: number; end: number; entryId: number };
/** Run 控制台链接全集：上游内置链接 + 本地 MyBatis 链接。 */
export type RunOutputLink = OutputLink | MybatisLink;
