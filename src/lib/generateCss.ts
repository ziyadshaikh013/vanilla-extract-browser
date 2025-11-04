import {
  type FileScope,
  type Adapter,
  type ComplexStyleRule,
  style,
  createTheme,
} from "@vanilla-extract/css";
import { removeAdapter, setAdapter } from "@vanilla-extract/css/adapter";
import { endFileScope, setFileScope } from "@vanilla-extract/css/fileScope";
import { transformCss } from "@vanilla-extract/css/transformCss";

export function stringifyFileScope({
  packageName,
  filePath,
}: FileScope): string {
  return packageName ? `${filePath}$$$${packageName}` : filePath;
}

export function parseFileScope(serialisedFileScope: string): FileScope {
  const [filePath, packageName] = serialisedFileScope.split("$$$");

  return {
    filePath,
    packageName,
  };
}

type StyleDefinitions = Record<string, ComplexStyleRule>;
type ThemeTokens = Record<string, unknown>;

type ThemeDefinition =
  | ThemeTokens
  | {
      tokens: ThemeTokens;
      debugId?: string;
    };

type ThemeDefinitions = Record<string, ThemeDefinition>;

interface IGenerateCssOptions {
  style?: StyleDefinitions;
  theme?: ThemeDefinitions;
}

interface ThemeResult {
  className: string;
  vars: ThemeTokens;
}

interface IGenerateCssResult {
  style: Record<string, string>;
  theme: Record<string, ThemeResult>;
  css: string;
}

function normaliseThemeDefinition(definition: ThemeDefinition): {
  tokens: ThemeTokens;
  debugId?: string;
} {
  if (isStructuredThemeDefinition(definition)) {
    return {
      tokens: definition.tokens,
      debugId: definition.debugId,
    };
  }

  return { tokens: definition };
}

function isStructuredThemeDefinition(
  definition: ThemeDefinition,
): definition is Extract<ThemeDefinition, { tokens: ThemeTokens }> {
  return (
    typeof definition === "object" &&
    definition !== null &&
    "tokens" in definition
  );
}

export async function generateCss({
  style: inputStyles,
  theme: inputThemes,
}: IGenerateCssOptions): Promise<IGenerateCssResult> {
  type Css = Parameters<Adapter["appendCss"]>[0];
  type Composition = Parameters<Adapter["registerComposition"]>[0];

  const cssByFileScope = new Map<string, Array<Css>>();
  const localClassNames = new Set<string>();
  const composedClassLists: Array<Composition> = [];
  const usedCompositions = new Set<string>();
  const generatedClassNames: Record<string, string> = {};
  const generatedThemes: Record<string, ThemeResult> = {};

  const cssAdapter: Adapter = {
    appendCss: (css, fileScope) => {
      const serialisedFileScope = stringifyFileScope(fileScope);
      const fileScopeCss = cssByFileScope.get(serialisedFileScope) ?? [];

      fileScopeCss.push(css);

      cssByFileScope.set(serialisedFileScope, fileScopeCss);
    },
    registerClassName: (className) => {
      localClassNames.add(className);
    },
    registerComposition: (composedClassList) => {
      composedClassLists.push(composedClassList);
    },
    markCompositionUsed: (identifier) => {
      usedCompositions.add(identifier);
    },
    onEndFileScope: () => {},
    getIdentOption: () => "short",
  };

  setAdapter(cssAdapter);

  setFileScope("randomeFilePath", "levo");

  try {
    for (const [key, value] of Object.entries(inputStyles ?? {})) {
      generatedClassNames[key] = style(value);
    }

    for (const [key, definition] of Object.entries(inputThemes ?? {})) {
      const { tokens, debugId } = normaliseThemeDefinition(definition);
      const themeResult = createTheme(tokens as any, debugId);

      if (Array.isArray(themeResult)) {
        const [className, vars] = themeResult;
        generatedThemes[key] = {
          className,
          vars: vars as ThemeTokens,
        };
      } else {
        generatedThemes[key] = {
          className: themeResult,
          vars: tokens,
        };
      }
    }

    const cssChunks: Array<string> = [];

    for (const [, fileScopeCss] of cssByFileScope) {
      const transformedCss = transformCss({
        localClassNames: Array.from(localClassNames),
        composedClassLists,
        cssObjs: fileScopeCss,
      }).join("\n");

      if (transformedCss) {
        cssChunks.push(transformedCss);
      }
    }

    return {
      style: generatedClassNames,
      theme: generatedThemes,
      css: cssChunks.join("\n"),
    };
  } finally {
    endFileScope();
    removeAdapter();
  }
}
