import { afterEach } from "bun:test";
import { cleanup } from "@testing-library/react";

// 各テスト後にクリーンアップ
afterEach(() => {
  cleanup();
});