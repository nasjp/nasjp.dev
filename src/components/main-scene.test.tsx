/// <reference lib="dom" />
import { beforeEach, describe, expect, mock, test } from "bun:test";
import { render, screen, waitFor } from "@testing-library/react";
import MainScene from "./main-scene";

// jest-dom matchers を手動で設定
const toBeInTheDocument = (element: HTMLElement | null) => {
  if (element?.ownerDocument?.contains(element)) {
    return { pass: true, message: () => "" };
  }
  return {
    pass: false,
    message: () => "Expected element to be in the document",
  };
};

const toHaveAttribute = (
  element: HTMLElement | null,
  name: string,
  value?: string,
) => {
  if (!element) return { pass: false, message: () => "Element is null" };
  const hasAttr = element.hasAttribute(name);
  if (!hasAttr)
    return {
      pass: false,
      message: () => `Expected element to have attribute ${name}`,
    };
  if (value !== undefined) {
    const attrValue = element.getAttribute(name);
    if (attrValue !== value) {
      return {
        pass: false,
        message: () =>
          `Expected attribute ${name} to be "${value}" but got "${attrValue}"`,
      };
    }
  }
  return { pass: true, message: () => "" };
};

const toHaveStyle = (
  element: HTMLElement | null,
  styles: Record<string, string>,
) => {
  if (!element) return { pass: false, message: () => "Element is null" };
  const computedStyle = window.getComputedStyle(element);
  for (const [property, value] of Object.entries(styles)) {
    const actualValue =
      (element.style as CSSStyleDeclaration)[property as never] ||
      computedStyle.getPropertyValue(property);
    if (actualValue !== value) {
      return {
        pass: false,
        message: () =>
          `Expected style ${property} to be "${value}" but got "${actualValue}"`,
      };
    }
  }
  return { pass: true, message: () => "" };
};

// カスタムマッチャーを登録
expect.extend({
  toBeInTheDocument,
  toHaveAttribute,
  toHaveStyle,
});

// Next.js Image コンポーネントのモック
mock.module("next/image", () => ({
  default: ({
    src,
    alt,
    ...props
  }: { src: string; alt?: string | null; [key: string]: unknown }) => {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      // biome-ignore lint/a11y/useAltText: This is a test mock for Next.js Image component
      <img src={src} alt={alt || ""} {...props} />
    );
  },
}));

describe("MainScene", () => {
  beforeEach(() => {
    // タイマーのモック
    mock.restore();
  });

  test("コンポーネントが正しくレンダリングされる", () => {
    const { container } = render(<MainScene />);

    // コンテナが存在することを確認
    expect(container.firstChild).toBeInTheDocument();
  });

  test("SVG要素が正しくレンダリングされる", () => {
    const { container } = render(<MainScene />);

    // SVG要素が存在することを確認
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg?.getAttribute("viewBox")).toBe("0 0 800 800");
  });

  test("初期状態では目のシーンが表示され、プロフィールシーンは非表示", () => {
    render(<MainScene />);

    // 目のシーンのコンテナを確認
    const svgContainer = screen.getByTitle("nasjp.dev's watching you")
      .parentElement?.parentElement;
    expect(svgContainer).toHaveStyle({ opacity: "1" });

    // プロフィールシーンが非表示であることを確認
    const profileContainer = screen.queryByText("nasjp.dev");
    if (profileContainer) {
      const profileWrapper = profileContainer.closest("div[style*='opacity']");
      expect(profileWrapper).toHaveStyle({ opacity: "0" });
    }
  });

  test.skip("10秒後にプロフィールシーンに遷移する", async () => {
    const { container } = render(<MainScene />);

    // プロフィールコンテナを特定（最後のdiv要素）
    const divElements = container.querySelectorAll("div");
    const profileContainer = divElements[divElements.length - 1];

    // 初期状態の確認
    expect(profileContainer.style.opacity).toBe("0");

    // 10秒待機して遷移を確認
    await new Promise((resolve) => setTimeout(resolve, 10500));

    expect(profileContainer.style.opacity).toBe("1");
  });

  test("プロフィールシーンが正しい内容を表示する", () => {
    render(<MainScene />);

    // プロフィール要素が存在することを確認（初期状態では非表示）
    expect(screen.getByText("nasjp.dev")).toBeInTheDocument();
    expect(screen.getByText(/Software engineer/)).toBeInTheDocument();
    expect(screen.getByAltText("Gohan")).toBeInTheDocument();
  });

  test("まつげのSVG要素が正しく生成される", () => {
    const { container } = render(<MainScene />);

    // まつげグループが存在することを確認
    const eyelashesGroup = container.querySelector("#eyelashes-group");
    expect(eyelashesGroup).toBeInTheDocument();

    // まつげのライン要素が生成されていることを確認
    const eyelashLines = eyelashesGroup?.querySelectorAll(".eyelash-line");
    expect(eyelashLines?.length).toBe(60);
  });

  test("虹彩要素が正しくレンダリングされる", () => {
    const { container } = render(<MainScene />);

    // 虹彩グループが存在することを確認
    const iris = container.querySelector("#iris");
    expect(iris).toBeInTheDocument();

    // 虹彩のテクスチャが存在することを確認
    const irisTexture = container.querySelector("#iris-texture");
    expect(irisTexture).toBeInTheDocument();

    // 瞳孔のハイライトが存在することを確認
    const pupil = container.querySelector("#pupil");
    expect(pupil).toBeInTheDocument();
  });

  test("ウィンドウリサイズ時にレスポンシブ対応が機能する", async () => {
    // モバイルサイズでレンダリング
    Object.defineProperty(window, "innerWidth", {
      value: 500,
      configurable: true,
    });
    Object.defineProperty(window, "innerHeight", {
      value: 800,
      configurable: true,
    });

    const { container } = render(<MainScene />);

    // コンポーネントの初期化を待つ
    await new Promise((resolve) => setTimeout(resolve, 100));

    // モバイル用のviewBoxが適用されることを確認
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("viewBox")).toBe("100 100 600 600");

    // デスクトップサイズに変更
    Object.defineProperty(window, "innerWidth", {
      value: 1200,
      configurable: true,
    });
    window.dispatchEvent(new Event("resize"));

    // リサイズ処理を待つ
    await new Promise((resolve) => setTimeout(resolve, 100));

    // デスクトップ用のviewBoxが適用されることを確認
    expect(svg?.getAttribute("viewBox")).toBe("0 0 800 800");
  });
});
