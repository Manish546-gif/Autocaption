import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generateModule from "@babel/generator";

const traverse = traverseModule.default || traverseModule;
const generate = generateModule.default || generateModule;

const root = path.dirname(fileURLToPath(import.meta.url));
const sourceDir = path.join(root, "source");
const outputDir = path.join(root, "effect-code");
const readableDir = path.join(outputDir, "readable");
const branchesDir = path.join(outputDir, "branches");
const previewBranchesDir = path.join(outputDir, "preview-branches");
const themesDir = path.join(outputDir, "themes");
const stylesDir = path.join(outputDir, "styles");

fs.rmSync(outputDir, { recursive: true, force: true });
for (const directory of [outputDir, readableDir, branchesDir, previewBranchesDir, themesDir, stylesDir]) {
  fs.mkdirSync(directory, { recursive: true });
}

const sourceFiles = {
  main: "main.9b3c493f.js",
  app: "app.69c28a9a.chunk.js",
};

const sources = {};
const asts = {};

for (const [key, file] of Object.entries(sourceFiles)) {
  const source = fs.readFileSync(path.join(sourceDir, file), "utf8");
  sources[file] = source;
  asts[file] = parse(source, {
    sourceType: "script",
    errorRecovery: false,
  });
}

function findWebpackModule(ast, moduleId) {
  let result = null;
  traverse(ast, {
    ObjectMethod(path) {
      const key = path.node.key;
      const id =
        key.type === "NumericLiteral"
          ? String(key.value)
          : key.type === "StringLiteral"
            ? key.value
            : null;
      if (id === moduleId && !result) result = path.node;
    },
    ObjectProperty(path) {
      const key = path.node.key;
      const id =
        key.type === "NumericLiteral"
          ? String(key.value)
          : key.type === "StringLiteral"
            ? key.value
            : null;
      if (
        id === moduleId &&
        !result &&
        ["FunctionExpression", "ArrowFunctionExpression"].includes(path.node.value.type)
      ) {
        result = path.node;
      }
    },
  });
  if (!result) throw new Error(`Webpack module ${moduleId} not found`);
  return result;
}

function findVariable(ast, name, minimumStart = 0, maximumStart = Number.POSITIVE_INFINITY) {
  let result = null;
  traverse(ast, {
    VariableDeclarator(path) {
      if (
        !result &&
        path.node.id.type === "Identifier" &&
        path.node.id.name === name &&
        path.node.start >= minimumStart &&
        path.node.start < maximumStart
      ) {
        result = path.node;
      }
    },
  });
  if (!result) throw new Error(`Variable ${name} not found`);
  return result;
}

function functionFromVariable(variable) {
  if (variable.init.type === "CallExpression") {
    const candidate = variable.init.arguments.find(
      (argument) =>
        argument.type === "FunctionExpression" || argument.type === "ArrowFunctionExpression",
    );
    if (candidate) return candidate;
  }
  if (
    variable.init.type === "FunctionExpression" ||
    variable.init.type === "ArrowFunctionExpression"
  ) {
    return variable.init;
  }
  throw new Error(`Variable ${variable.id.name} is not a function`);
}

function generateCode(node) {
  return generate(node, {
    comments: true,
    compact: false,
    concise: false,
    retainLines: false,
    jsescOption: { minimal: true },
  }).code;
}

function sourceHeader(file, moduleId, extra = "") {
  return `/**
 * WhiteStair reference source extracted from:
 * https://whitestair.com/static/js/${file}
 * Webpack module: ${moduleId}
 * Generated: ${new Date().toISOString()}
 *
 * This is de-minified reference code. Production names remain minified because the
 * deployed site does not publish source maps. Review licensing before redistribution.
${extra} */
`;
}

function writeReadableModule(file, moduleId, outputName, extra = "") {
  const moduleNode = findWebpackModule(asts[file], moduleId);
  const body = generateCode(moduleNode);
  fs.writeFileSync(
    path.join(readableDir, outputName),
    `${sourceHeader(file, moduleId, extra)}\nconst webpackModule = {\n${body}\n};\n`,
  );
  return {
    file: `readable/${outputName}`,
    moduleId,
    sourceStart: moduleNode.start,
    sourceEnd: moduleNode.end,
    bytes: moduleNode.end - moduleNode.start,
  };
}

const readableModules = [
  writeReadableModule(
    sourceFiles.main,
    "6030",
    "main-template-preview-module-6030.js",
    " * Contains the public catalog preview dispatcher and template-specific preview renderers.\n",
  ),
  writeReadableModule(
    sourceFiles.main,
    "5034",
    "main-template-definitions-module-5034.js",
    " * Contains the complete template definition array and resolved template defaults.\n",
  ),
  writeReadableModule(
    sourceFiles.main,
    "9050",
    "main-shared-effects-module-9050.js",
    " * Contains transition definitions, transition timings, caption helpers, and the complete\n * public-preview Caption Transition Animations CSS payload.\n",
  ),
  writeReadableModule(
    sourceFiles.main,
    "4153",
    "main-ransom-effects-module-4153.js",
    " * Contains the seeded ransom-note font, color, rotation, scale, and torn-paper helpers.\n",
  ),
  writeReadableModule(
    sourceFiles.app,
    "7038",
    "app-editor-module-7038.js",
    " * Contains the authenticated editor and the production caption renderer used by the app.\n",
  ),
];

const appDy = findVariable(asts[sourceFiles.app], "Dy", 900000);
const dyFunction = functionFromVariable(appDy);
fs.writeFileSync(
  path.join(readableDir, "app-caption-renderer.js"),
  `${sourceHeader(
    sourceFiles.app,
    "7038",
    " * Extract: Dy, the production caption renderer. It contains every template-specific branch.\n",
  )}\nconst Dy = ${generateCode(dyFunction)};\n`,
);

const appPy = findVariable(asts[sourceFiles.app], "py", 900000);
const pyFunction = functionFromVariable(appPy);
fs.writeFileSync(
  path.join(readableDir, "app-generic-transition-renderer.js"),
  `${sourceHeader(
    sourceFiles.app,
    "7038",
    " * Extract: py, the generic per-word transition renderer used by templates without a\n * dedicated effect branch.\n",
  )}\nconst renderGenericTransition = ${generateCode(pyFunction)};\n`,
);

const previewModule = findWebpackModule(asts[sourceFiles.main], "6030");
const previewTe = findVariable(
  asts[sourceFiles.main],
  "te",
  previewModule.start,
  previewModule.end,
);
const previewDispatcher = functionFromVariable(previewTe);
fs.writeFileSync(
  path.join(readableDir, "main-preview-dispatcher.js"),
  `${sourceHeader(
    sourceFiles.main,
    "6030",
    " * Extract: te, the public catalog preview dispatcher.\n",
  )}\nconst renderPreview = ${generateCode(previewDispatcher)};\n`,
);

const previewDefaultParts = previewDispatcher.body.body.slice(-2);
fs.writeFileSync(
  path.join(readableDir, "main-preview-default-renderer.js"),
  `${sourceHeader(
    sourceFiles.main,
    "6030",
    " * Extract: the default public-preview renderer used after all effect-specific branches.\n",
  )}\n${previewDefaultParts.map((part) => generateCode(part)).join("\n")}\n`,
);

function slug(value) {
  return String(value)
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function directMemberName(test, objectName, propertyName) {
  if (
    test.type !== "MemberExpression" ||
    test.computed ||
    test.object.type !== "Identifier" ||
    test.object.name !== objectName ||
    test.property.type !== "Identifier" ||
    (propertyName !== undefined && test.property.name !== propertyName)
  ) {
    return null;
  }
  return test.property.name;
}

function classifyProductionBranch(statement, source) {
  const direct = directMemberName(statement.test, "b", undefined);
  if (direct) return { kind: "direct", name: direct, flag: direct };
  const condition = source.slice(statement.test.start, statement.test.end);
  if (condition.includes("b.noCaption")) return { kind: "noCaption", name: "noCaption", flag: "noCaption" };
  if (condition.includes("yc(b)")) return { kind: "genericStyled", name: "genericStyled", flag: null };
  if (condition.includes("Te.Q9")) return { kind: "blockTransition", name: "blockTransition", flag: null };
  return null;
}

const productionBranches = [];
for (const statement of dyFunction.body.body) {
  if (statement.type !== "IfStatement") continue;
  const classification = classifyProductionBranch(statement, sources[sourceFiles.app]);
  if (!classification) continue;
  const filename = `${String(productionBranches.length + 1).padStart(2, "0")}-${slug(classification.name)}.js`;
  const condition = sources[sourceFiles.app].slice(statement.test.start, statement.test.end);
  const code = generateCode(statement);
  const header = `/**
 * WhiteStair production renderer branch: ${classification.name}
 * Source: ${sourceFiles.app}, Webpack module 7038
 * Source offsets: ${statement.start}-${statement.end}
 * Condition: ${condition}
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */
`;
  fs.writeFileSync(path.join(branchesDir, filename), `${header}\n${code}\n`);
  productionBranches.push({
    ...classification,
    condition,
    file: `branches/${filename}`,
    sourceStart: statement.start,
    sourceEnd: statement.end,
    bytes: statement.end - statement.start,
  });
}

function classifyPreviewBranch(statement, source) {
  const direct = directMemberName(statement.test, "e", undefined);
  if (direct) return { kind: "direct", name: direct, flag: direct };
  const condition = source.slice(statement.test.start, statement.test.end);
  if (condition.includes('e.dynLuxe&&"villa"===e.luxeVariant')) {
    return { kind: "compound", name: "dynLuxeVilla", flag: null };
  }
  if (condition.includes('e.impactGlow&&"clean"===e.impactVariant')) {
    return { kind: "compound", name: "impactGlowClean", flag: null };
  }
  if (condition.includes('"headline"===e.id')) {
    return { kind: "compound", name: "headline", flag: null };
  }
  if (condition.includes("e.clean&&e.cleanPlain")) {
    return { kind: "compound", name: "cleanPlain", flag: null };
  }
  if (condition.includes("e.customCSS&&e.customCSS.textShadow")) {
    return { kind: "compound", name: "customTextShadow", flag: null };
  }
  if (condition.includes("e.linesPerBlock>1&&e.line2Style")) {
    return { kind: "compound", name: "line2Shadow", flag: null };
  }
  if (condition.includes("Array.isArray(e.gradientColors)")) {
    return { kind: "compound", name: "gradientColors", flag: null };
  }
  if (condition.includes("e.linesPerBlock>1")) {
    return { kind: "compound", name: "multiLine", flag: null };
  }
  return null;
}

const previewBranches = [];
for (const statement of previewDispatcher.body.body) {
  if (statement.type !== "IfStatement") continue;
  const classification = classifyPreviewBranch(statement, sources[sourceFiles.main]);
  if (!classification) continue;
  const filename = `${String(previewBranches.length + 1).padStart(2, "0")}-${slug(classification.name)}.js`;
  const condition = sources[sourceFiles.main].slice(statement.test.start, statement.test.end);
  const code = generateCode(statement);
  const header = `/**
 * WhiteStair public-preview renderer branch: ${classification.name}
 * Source: ${sourceFiles.main}, Webpack module 6030
 * Source offsets: ${statement.start}-${statement.end}
 * Condition: ${condition}
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */
`;
  fs.writeFileSync(path.join(previewBranchesDir, filename), `${header}\n${code}\n`);
  previewBranches.push({
    ...classification,
    condition,
    file: `preview-branches/${filename}`,
    sourceStart: statement.start,
    sourceEnd: statement.end,
    bytes: statement.end - statement.start,
  });
}

function staticString(node) {
  if (!node) return null;
  switch (node.type) {
    case "StringLiteral":
      return node.value;
    case "NumericLiteral":
      return String(node.value);
    case "BooleanLiteral":
      return String(node.value);
    case "TemplateLiteral":
      if (node.expressions.length) return null;
      return node.quasis.map((quasi) => quasi.value.cooked ?? quasi.value.raw).join("");
    case "CallExpression": {
      const callee = node.callee;
      if (
        callee?.type !== "MemberExpression" ||
        callee.computed ||
        callee.property?.type !== "Identifier" ||
        callee.property.name !== "concat"
      ) {
        return null;
      }
      const base = staticString(callee.object);
      if (base === null) return null;
      let value = base;
      for (const argument of node.arguments) {
        const part = staticString(argument);
        if (part === null) return null;
        value += part;
      }
      return value;
    }
    default:
      return null;
  }
}

const sharedModule = findWebpackModule(asts[sourceFiles.main], "9050");
const sharedCssVariable = findVariable(
  asts[sourceFiles.main],
  "H",
  sharedModule.start,
  sharedModule.end,
);
const previewTransitionCss = staticString(sharedCssVariable.init);
if (!previewTransitionCss || !previewTransitionCss.includes("Caption Transition Animations")) {
  throw new Error("Public-preview Caption Transition Animations CSS payload not found");
}

const productionCssCandidates = [];
traverse(asts[sourceFiles.app], {
  StringLiteral(path) {
    if (
      path.node.value.includes("/* === Caption Transition Animations === */") &&
      path.node.value.length > 5000
    ) {
      productionCssCandidates.push(path.node.value);
    }
  },
});
productionCssCandidates.sort((left, right) => right.length - left.length);
const productionTransitionCss = productionCssCandidates[0];
if (!productionTransitionCss) {
  throw new Error("Production Caption Transition Animations CSS payload not found");
}

fs.writeFileSync(path.join(stylesDir, "caption-transitions-preview.css"), previewTransitionCss);
fs.writeFileSync(path.join(stylesDir, "caption-transitions-production.css"), productionTransitionCss);
fs.copyFileSync(
  path.join(sourceDir, "main.03a852f3.css"),
  path.join(stylesDir, "deployed-main-stylesheet.css"),
);
fs.copyFileSync(
  path.join(sourceDir, "app.fafabc5d.chunk.css"),
  path.join(stylesDir, "deployed-app-stylesheet.css"),
);

function literalValue(node) {
  if (!node) return null;
  switch (node.type) {
    case "StringLiteral":
      return node.value;
    case "NumericLiteral":
      return node.value;
    case "BooleanLiteral":
      return node.value;
    case "NullLiteral":
      return null;
    case "Identifier":
      return node.name === "undefined" ? null : `[[${node.name}]]`;
    case "UnaryExpression": {
      const argument = literalValue(node.argument);
      if (typeof argument !== "number") return null;
      return node.operator === "-" ? -argument : argument;
    }
    case "CallExpression": {
      const firstArgument = node.arguments[0];
      return firstArgument ? literalValue(firstArgument) : null;
    }
    case "ArrayExpression":
      return node.elements.map(literalValue);
    case "ObjectExpression": {
      const output = {};
      for (const property of node.properties) {
        if (property.type !== "ObjectProperty") continue;
        const key =
          property.key.type === "Identifier"
            ? property.key.name
            : property.key.type === "StringLiteral"
              ? property.key.value
              : property.key.value;
        output[key] = literalValue(property.value);
      }
      return output;
    }
    default:
      return null;
  }
}

function transitionObject(element) {
  if (!element) return null;
  if (element.type === "ObjectExpression") return element;
  if (element.type === "CallExpression" && element.arguments[0]?.type === "ObjectExpression") {
    return element.arguments[0];
  }
  return null;
}

const transitions = [];
traverse(asts[sourceFiles.main], {
  VariableDeclarator(path) {
    if (
      path.node.id.type !== "Identifier" ||
      path.node.id.name !== "c" ||
      path.node.init?.type !== "ArrayExpression" ||
      !path.node.init.elements.some((element) => {
        const object = transitionObject(element);
        return object?.properties.some(
          (property) =>
            property.type === "ObjectProperty" &&
            property.key.type === "Identifier" &&
            property.key.name === "id" &&
            property.value.type === "StringLiteral" &&
            property.value.value === "pop-in",
        );
      })
    ) {
      return;
    }
    for (const element of path.node.init.elements) {
      const value = literalValue(element);
      if (value && value.id) transitions.push(value);
    }
  },
});

const transitionDurations = {};
traverse(asts[sourceFiles.main], {
  ObjectExpression(path) {
    const entries = path.node.properties.filter(
      (property) =>
        property.type === "ObjectProperty" &&
        property.key.type === "StringLiteral" &&
        property.key.value.startsWith("anim-") &&
        property.value.type === "NumericLiteral",
    );
    if (entries.length < 5) return;
    for (const entry of entries) transitionDurations[entry.key.value] = entry.value.value;
  },
});

const appModule = findWebpackModule(asts[sourceFiles.app], "7038");
const legacyGenericThemeIds = new Set();
traverse(asts[sourceFiles.app], {
  VariableDeclarator(path) {
    if (
      path.node.id.type !== "Identifier" ||
      path.node.id.name !== "mc" ||
      path.node.start < appModule.start ||
      path.node.start >= appModule.end ||
      path.node.init?.type !== "NewExpression" ||
      path.node.init.callee?.type !== "Identifier" ||
      path.node.init.callee.name !== "Set"
    ) {
      return;
    }
    const values = path.node.init.arguments[0];
    if (values?.type !== "ArrayExpression") return;
    for (const element of values.elements) {
      if (element?.type === "StringLiteral") legacyGenericThemeIds.add(element.value);
    }
  },
});
if (legacyGenericThemeIds.size === 0) {
  throw new Error("Legacy generic theme ID set not found");
}

const productionDirectBranches = productionBranches.filter((branch) => branch.kind === "direct");
const productionSpecialBranches = Object.fromEntries(
  productionBranches
    .filter((branch) => branch.kind !== "direct")
    .map((branch) => [branch.kind, branch]),
);

function hasThemeFlag(theme, flag) {
  if (flag === "shineColors" || flag === "fusionColors" || flag === "tripleColors" || flag === "pillBg") {
    return Boolean(theme[flag]);
  }
  return theme[flag] === true;
}

function matchingProductionDirectBranches(theme) {
  return productionDirectBranches.filter((branch) => hasThemeFlag(theme, branch.flag));
}

function previewBranchMatches(theme, branch) {
  if (branch.kind === "direct") return hasThemeFlag(theme, branch.flag);
  switch (branch.name) {
    case "dynLuxeVilla":
      return theme.dynLuxe === true && theme.luxeVariant === "villa";
    case "impactGlowClean":
      return theme.impactGlow === true && theme.impactVariant === "clean";
    case "headline":
      return theme.id === "headline";
    case "cleanPlain":
      return theme.clean === true && theme.cleanPlain === true;
    case "customTextShadow":
      return Boolean(theme.customCSS?.textShadow) && !theme.shineColors && !theme.fusionColors;
    case "line2Shadow":
      return (
        Number(theme.linesPerBlock || 0) > 1 &&
        Boolean(theme.line2Style) &&
        /textShadow/i.test(Object.keys(theme.line2Style).join(","))
      );
    case "gradientColors":
      return Array.isArray(theme.gradientColors) && theme.gradientColors.length >= 2;
    case "multiLine":
      return Number(theme.linesPerBlock || 0) > 1;
    default:
      return false;
  }
}

function matchingPreviewBranch(theme) {
  return previewBranches.find((branch) => previewBranchMatches(theme, branch)) || null;
}

const themeRows = JSON.parse(fs.readFileSync(path.join(root, "themes.json"), "utf8"));
if (!Array.isArray(themeRows) || themeRows.length === 0) {
  throw new Error("themes.json did not contain a template array");
}

function readGenerated(relativeFile) {
  return fs.readFileSync(path.join(outputDir, relativeFile), "utf8");
}

function productionPathForTheme(theme) {
  if (theme.noCaption === true || theme.id === "no-caption") {
    return {
      primary: {
        kind: "noCaption",
        branch: productionSpecialBranches.noCaption,
      },
      alternates: [],
      genericTransition: false,
    };
  }

  const directMatches = matchingProductionDirectBranches(theme);
  if (legacyGenericThemeIds.has(theme.id) && !theme.disableTransitions) {
    return {
      primary: {
        kind: "genericStyled",
        branch: productionSpecialBranches.genericStyled,
      },
      alternates: directMatches.map((branch) => ({ kind: "direct", branch })),
      genericTransition: true,
    };
  }

  if (directMatches.length) {
    return {
      primary: {
        kind: "direct",
        branch: directMatches[0],
      },
      alternates: [],
      genericTransition: false,
    };
  }

  return {
    primary: {
      kind: "genericTransition",
      branch: null,
    },
    alternates: [],
    genericTransition: true,
  };
}

const themeMap = [];
for (let index = 0; index < themeRows.length; index += 1) {
  const row = themeRows[index];
  const theme = row.theme;
  const productionPath = productionPathForTheme(theme);
  const previewBranch = matchingPreviewBranch(theme);
  const filename = `${String(index + 1).padStart(2, "0")}-${slug(row.title)}.js`;
  const configJson = JSON.stringify(theme, null, 2);
  const productionAlternates = productionPath.alternates
    .map((alternate) => ` * - ${alternate.kind}: ${alternate.branch.name} (${alternate.branch.condition})`)
    .join("\n");
  const header = `/**
 * WhiteStair template effect: ${row.title}
 * Template ID: ${theme.id}
 * Catalog index: ${index + 1}
 * Description: ${theme.description || "No description supplied."}
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: ${productionPath.primary.kind}${
   productionPath.primary.branch ? ` (${productionPath.primary.branch.condition})` : ""
 }
 * Production alternates:
${productionAlternates || " * - None"}
 * Public-preview renderer path: ${
   previewBranch ? `${previewBranch.name} (${previewBranch.condition})` : "default renderer"
 }
 *
 * Complete production renderer: readable/app-caption-renderer.js
 * Complete public-preview dispatcher: readable/main-preview-dispatcher.js
 * Generic production transition renderer: readable/app-generic-transition-renderer.js
 * Public-preview transition CSS: styles/caption-transitions-preview.css
 * Production transition CSS: styles/caption-transitions-production.css
 * Deployed catalog stylesheet: styles/deployed-main-stylesheet.css
 *
 * These extracts reference closure variables from the deployed site. They are reference
 * source, not standalone modules. For AutoCaption, port animation state to the Remotion frame.
 */

const templateConfig = ${configJson};
`;

  const fragments = [];
  if (productionPath.primary.branch) {
    fragments.push(
      `\n// ---- Production renderer: ${productionPath.primary.branch.name} ----\n${readGenerated(
        productionPath.primary.branch.file,
      )}`,
    );
  } else {
    fragments.push(
      `\n// ---- Production renderer: generic/default transition path ----\n${readGenerated(
        "readable/app-generic-transition-renderer.js",
      )}`,
    );
  }

  for (const alternate of productionPath.alternates) {
    fragments.push(
      `\n// ---- Alternate production renderer: ${alternate.branch.name} ----\n${readGenerated(
        alternate.branch.file,
      )}`,
    );
  }

  if (previewBranch) {
    fragments.push(
      `\n// ---- Public catalog preview: ${previewBranch.name} ----\n${readGenerated(previewBranch.file)}`,
    );
  } else {
    fragments.push(
      `\n// ---- Public catalog preview: default renderer ----\n${readGenerated(
        "readable/main-preview-default-renderer.js",
      )}`,
    );
  }

  fs.writeFileSync(path.join(themesDir, filename), `${header}${fragments.join("\n")}\n`);

  const implementationFiles = [];
  if (productionPath.primary.branch) implementationFiles.push(productionPath.primary.branch.file);
  else implementationFiles.push("readable/app-generic-transition-renderer.js");
  for (const alternate of productionPath.alternates) implementationFiles.push(alternate.branch.file);
  if (previewBranch) implementationFiles.push(previewBranch.file);
  else implementationFiles.push("readable/main-preview-default-renderer.js");

  themeMap.push({
    index: index + 1,
    name: row.title,
    id: theme.id,
    description: theme.description || "",
    tags: Array.isArray(theme.tags) ? theme.tags : [],
    mode: theme.__mode || "normal",
    legacyGenericRenderer: legacyGenericThemeIds.has(theme.id),
    production: {
      primary: {
        kind: productionPath.primary.kind,
        branch: productionPath.primary.branch?.name || null,
        condition: productionPath.primary.branch?.condition || null,
        file: productionPath.primary.branch?.file || "readable/app-generic-transition-renderer.js",
      },
      alternates: productionPath.alternates.map((alternate) => ({
        kind: alternate.kind,
        branch: alternate.branch.name,
        condition: alternate.branch.condition,
        file: alternate.branch.file,
      })),
    },
    preview: {
      primary: {
        branch: previewBranch?.name || "default",
        condition: previewBranch?.condition || null,
        file: previewBranch?.file || "readable/main-preview-default-renderer.js",
      },
    },
    implementationFiles: [...new Set(implementationFiles)],
    themeFile: `themes/${filename}`,
    productionRenderer: "readable/app-caption-renderer.js",
    genericRenderer: "readable/app-generic-transition-renderer.js",
    previewDispatcher: "readable/main-preview-dispatcher.js",
    previewTransitionCss: "styles/caption-transitions-preview.css",
    productionTransitionCss: "styles/caption-transitions-production.css",
  });
}

const sourceUrlByFile = {
  "main.9b3c493f.js": "https://whitestair.com/static/js/main.9b3c493f.js",
  "main.03a852f3.css": "https://whitestair.com/static/css/main.03a852f3.css",
  "mfx.b1a6e13f.chunk.js": "https://whitestair.com/static/js/mfx.b1a6e13f.chunk.js",
  "493.8da3a4a7.chunk.js": "https://whitestair.com/static/js/493.8da3a4a7.chunk.js",
  "app.69c28a9a.chunk.js": "https://whitestair.com/static/js/app.69c28a9a.chunk.js",
  "app.fafabc5d.chunk.css": "https://whitestair.com/static/css/app.fafabc5d.chunk.css",
  "183.113e6177.chunk.js": "https://whitestair.com/static/js/183.113e6177.chunk.js",
  "206.40763402.chunk.js": "https://whitestair.com/static/js/206.40763402.chunk.js",
  "main.9b3c493f.js.LICENSE.txt": "https://whitestair.com/static/js/main.9b3c493f.js.LICENSE.txt",
};
const sourceManifest = Object.entries(sourceUrlByFile).map(([file, url]) => {
  const filePath = path.join(sourceDir, file);
  const bytes = fs.readFileSync(filePath);
  return {
    file,
    url,
    bytes: bytes.length,
    sha256: createHash("sha256").update(bytes).digest("hex"),
  };
});
fs.writeFileSync(
  path.join(outputDir, "source-manifest.json"),
  `${JSON.stringify({ generatedAt: new Date().toISOString(), files: sourceManifest }, null, 2)}\n`,
);

const auditMarkers = [
  "crazy2-caption",
  "captionAppearIn",
  "estateFlash",
  "ransom",
  "popupChat",
  "headlineFire",
  "notificationBanner",
  "tornPaper",
  "slidingHighlight",
];
const bundleAudit = [];
for (const entry of sourceManifest) {
  if (!entry.file.endsWith(".js")) continue;
  const source = fs.readFileSync(path.join(sourceDir, entry.file), "utf8");
  let moduleIds = [];
  let parseError = null;
  try {
    const ast = parse(source, { sourceType: "script", errorRecovery: false });
    const ids = new Set();
    traverse(ast, {
      ObjectMethod(path) {
        const key = path.node.key;
        if (key.type === "NumericLiteral" || key.type === "StringLiteral") {
          if (/^\d+$/.test(String(key.value))) ids.add(String(key.value));
        }
      },
      ObjectProperty(path) {
        const key = path.node.key;
        if (
          (key.type === "NumericLiteral" || key.type === "StringLiteral") &&
          /^\d+$/.test(String(key.value)) &&
          ["FunctionExpression", "ArrowFunctionExpression"].includes(path.node.value.type)
        ) {
          ids.add(String(key.value));
        }
      },
    });
    moduleIds = [...ids].sort((left, right) => Number(left) - Number(right));
  } catch (error) {
    parseError = error.message;
  }
  const templateHits = themeRows
    .map((row) => row.theme.id)
    .filter((id) => source.includes(`"${id}"`) || source.includes(`'${id}'`));
  const markerHits = Object.fromEntries(
    auditMarkers.map((marker) => [marker, source.split(marker).length - 1]),
  );
  bundleAudit.push({
    file: entry.file,
    bytes: entry.bytes,
    webpackModuleCount: moduleIds.length,
    webpackModuleIds: moduleIds,
    templateIdHits: templateHits,
    templateIdHitCount: templateHits.length,
    effectMarkerHits: markerHits,
    parseError,
  });
}
fs.writeFileSync(
  path.join(outputDir, "bundle-audit.json"),
  `${JSON.stringify({ generatedAt: new Date().toISOString(), bundles: bundleAudit }, null, 2)}\n`,
);

const map = {
  generatedAt: new Date().toISOString(),
  source: {
    main: sourceUrlByFile[sourceFiles.main],
    app: sourceUrlByFile[sourceFiles.app],
    originalBundles: "../source/",
    manifest: "source-manifest.json",
  },
  counts: {
    templates: themeMap.length,
    productionBranches: productionBranches.length,
    previewBranches: previewBranches.length,
    transitions: transitions.length,
    previewTransitionCssBytes: Buffer.byteLength(previewTransitionCss),
    productionTransitionCssBytes: Buffer.byteLength(productionTransitionCss),
  },
  legacyGenericThemeIds: [...legacyGenericThemeIds],
  readableModules,
  bundleAudit,
  productionBranches,
  previewBranches,
  transitions,
  transitionDurations,
  templates: themeMap,
};
fs.writeFileSync(path.join(outputDir, "effect-map.json"), `${JSON.stringify(map, null, 2)}\n`);

function csvCell(value) {
  const text = Array.isArray(value) ? value.join("; ") : String(value ?? "");
  return `"${text.replace(/"/g, '""')}"`;
}
const csvRows = [
  [
    "index",
    "name",
    "id",
    "description",
    "mode",
    "production_path",
    "production_branch",
    "production_condition",
    "production_alternates",
    "preview_branch",
    "preview_condition",
    "implementation_files",
    "theme_effect_file",
  ],
  ...themeMap.map((entry) => [
    entry.index,
    entry.name,
    entry.id,
    entry.description,
    entry.mode,
    entry.production.primary.kind,
    entry.production.primary.branch,
    entry.production.primary.condition,
    entry.production.alternates.map((alternate) => alternate.branch),
    entry.preview.primary.branch,
    entry.preview.primary.condition,
    entry.implementationFiles,
    entry.themeFile,
  ]),
];
fs.writeFileSync(
  path.join(outputDir, "EFFECT_INDEX.csv"),
  `${csvRows.map((row) => row.map(csvCell).join(",")).join("\n")}\n`,
);

const transitionTable = transitions
  .map(
    (transition) =>
      `| \`${transition.id}\` | ${transition.name} | \`${transition.cssClass || ""}\` | ${transition.delayBase ?? "—"} | ${transitionDurations[transition.cssClass] ?? "—"} |`,
  )
  .join("\n");

const readme = `# WhiteStair effect code extraction

This directory contains de-minified implementation source behind all 73 public WhiteStair caption templates, the public catalog preview renderer, the production editor renderer, and the generic word-transition animations.

## Coverage

- **73 public template effect files** in \`themes/\` (one per template)
- **${productionBranches.length} production renderer branches** in \`branches/\`
- **${previewBranches.length} public-preview renderer branches** in \`preview-branches/\`
- **${transitions.length} generic transitions** in \`effect-map.json\`
- **${Buffer.byteLength(previewTransitionCss).toLocaleString("en-US")} bytes** of public-preview transition CSS
- **${Buffer.byteLength(productionTransitionCss).toLocaleString("en-US")} bytes** of production transition CSS
- Exact original deployed bundles, stylesheets, URLs, sizes, and SHA-256 hashes in \`../source/\` and \`source-manifest.json\`
- Cross-bundle template/effect marker audit in \`bundle-audit.json\`

Every file in \`themes/\` contains:

1. The exact resolved template configuration as \`templateConfig\`.
2. The matching production renderer branch (or the complete generic transition renderer).
3. Any alternate matching production branch.
4. The matching public catalog preview branch (or its default renderer).

## Start here

1. \`readable/app-caption-renderer.js\` — complete production renderer (\`Dy\`).
2. \`readable/main-preview-dispatcher.js\` — complete public catalog preview dispatcher (\`te\`).
3. \`readable/app-generic-transition-renderer.js\` — production generic transition renderer (\`py\`).
4. \`readable/main-shared-effects-module-9050.js\` — transition registry, timings, helpers, and public-preview transition CSS source.
5. \`readable/main-template-preview-module-6030.js\` — complete public preview module.
6. \`readable/main-template-definitions-module-5034.js\` — complete template definitions.
7. \`branches/\` — one readable file per production renderer branch.
8. \`preview-branches/\` — one readable file per public-preview renderer branch.
9. \`themes/\` — one source file per public template.
10. \`effect-map.json\` / \`EFFECT_INDEX.csv\` — machine-readable mapping.
11. \`bundle-audit.json\` — Webpack module counts, template-ID hits, and effect-marker hits for every downloaded JavaScript bundle.

## Styles

- \`styles/caption-transitions-preview.css\` — exact public-preview transition CSS payload recovered from Webpack module 9050.
- \`styles/caption-transitions-production.css\` — exact production transition CSS payload recovered from the app chunk.
- \`styles/deployed-main-stylesheet.css\` — exact deployed main stylesheet, including effect-specific keyframes.
- \`styles/deployed-app-stylesheet.css\` — exact deployed editor stylesheet.

## Generic transitions

| ID | Name | CSS class | Delay base | Duration |
|---|---|---|---:|---:|
${transitionTable}

## Implementation notes

- These files are reference extracts from a minified production deployment. The site publishes no source map, so local variable names and React JSX transform calls remain minified.
- The fragments are not standalone modules; they depend on variables from the deployed editor/catalog closure. The complete enclosing modules are included in \`readable/\`.
- The public \`/app\` route redirects unauthenticated users to \`/login\`. The production renderer was recovered from the deployed app chunk; no authenticated request was required for this extraction.
- The public catalog combines normal and one-word modes into the 73 visible templates represented here.
- This extraction did **not** modify the AutoCaption application code.
- For this repository, effects must be ported to the existing Remotion composition and depend on the Remotion frame. Do not copy browser CSS timers or unseeded randomness into exported video effects.
- Review the source site's license and terms before redistributing extracted implementation code.

## Rebuild

From the \`WhiteStair Scrape\` folder:

\`\`\`powershell
node .\\extract-effect-code.mjs
\`\`\`

The extractor uses the locally installed \`@babel/parser\`, \`@babel/traverse\`, and \`@babel/generator\` packages. It cleans and regenerates only \`effect-code/\`.
`;
fs.writeFileSync(path.join(outputDir, "README.md"), readme);

const generatedJsFiles = [];
for (const directory of [readableDir, branchesDir, previewBranchesDir, themesDir]) {
  for (const file of fs.readdirSync(directory)) {
    if (file.endsWith(".js")) generatedJsFiles.push(path.join(directory, file));
  }
}
const parseErrors = [];
for (const file of generatedJsFiles) {
  try {
    parse(fs.readFileSync(file, "utf8"), {
      sourceType: "script",
      errorRecovery: false,
      allowReturnOutsideFunction: true,
    });
  } catch (error) {
    parseErrors.push({ file: path.relative(outputDir, file), message: error.message });
  }
}

const themeFilesOnDisk = fs
  .readdirSync(themesDir)
  .filter((file) => file.endsWith(".js"))
  .sort();
const missingImplementationFiles = [];
for (const entry of themeMap) {
  for (const relativeFile of [entry.themeFile, ...entry.implementationFiles]) {
    if (!fs.existsSync(path.join(outputDir, relativeFile))) {
      missingImplementationFiles.push({ template: entry.id, file: relativeFile });
    }
  }
}

const verification = {
  generatedAt: new Date().toISOString(),
  passed:
    themeRows.length === 73 &&
    themeMap.length === 73 &&
    themeFilesOnDisk.length === 73 &&
    parseErrors.length === 0 &&
    missingImplementationFiles.length === 0 &&
    bundleAudit.every((bundle) => bundle.parseError === null) &&
    previewTransitionCss.includes("anim-pop") &&
    productionTransitionCss.includes("anim-slide-up"),
  checks: {
    sourceTemplates: themeRows.length,
    mappedTemplates: themeMap.length,
    themeFilesOnDisk: themeFilesOnDisk.length,
    generatedJavaScriptFilesParsed: generatedJsFiles.length - parseErrors.length,
    generatedJavaScriptFilesTotal: generatedJsFiles.length,
    missingImplementationFiles: missingImplementationFiles.length,
    auditedJavaScriptBundles: bundleAudit.length,
    bundleParseErrors: bundleAudit.filter((bundle) => bundle.parseError !== null).length,
    previewTransitionCssBytes: Buffer.byteLength(previewTransitionCss),
    productionTransitionCssBytes: Buffer.byteLength(productionTransitionCss),
  },
  parseErrors,
  missingImplementationFiles,
};
fs.writeFileSync(path.join(outputDir, "verification.json"), `${JSON.stringify(verification, null, 2)}\n`);

if (!verification.passed) {
  throw new Error(`Effect extraction verification failed: ${JSON.stringify(verification, null, 2)}`);
}

console.log(
  `Extracted and verified ${themeMap.length} template effect files, ${productionBranches.length} production branches, ${previewBranches.length} preview branches, and ${transitions.length} generic transitions.`,
);
