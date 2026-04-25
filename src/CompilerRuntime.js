const compilerRoot = "/playground-bundles";
const loadedScripts = new Map();
const compilerApis = new Map();
const compilers = new Map();
const loadedLibrariesByVersion = new Map();
let activeLibraryVersion = null;

export const defaultWarnFlags = "+a-4-9-20-40-41-42-50-61-102-109";
export const defaultCompilerVersion = "v12.2.0";
export const availableCompilerVersions = [
  { id: "v13.0.0-alpha.3", label: "13.0.0-alpha.3" },
  { id: "v12.2.0", label: "12.2.0" }
];

function loadScript(src, { cache = true } = {}) {
  if (cache && loadedScripts.has(src)) {
    return loadedScripts.get(src);
  }

  const promise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Could not load ${src}`));
    document.head.appendChild(script);
  });

  if (cache) {
    loadedScripts.set(src, promise);
  }
  return promise;
}

function hasFunction(value, name) {
  return value != null && typeof value[name] === "function";
}

function versionRoot(version) {
  return `${compilerRoot}/${version || defaultCompilerVersion}`;
}

function applyConfig(instance, config) {
  if (instance == null || config == null) {
    return;
  }

  if (hasFunction(instance, "setModuleSystem")) {
    instance.setModuleSystem(config.moduleSystem || "esmodule");
  }
  if (hasFunction(instance, "setWarnFlags")) {
    instance.setWarnFlags(config.warnFlags || defaultWarnFlags);
  }
  if (hasFunction(instance, "setFilename")) {
    instance.setFilename("Playground.res");
  }
  if (hasFunction(instance, "setJsxPreserveMode")) {
    instance.setJsxPreserveMode(Boolean(config.jsxPreserveMode));
  }
  if (hasFunction(instance, "setExperimentalFeatures")) {
    instance.setExperimentalFeatures(config.experimentalFeatures || []);
  }
}

function normalizeConfig(rawConfig) {
  const rawModuleSystem = rawConfig?.module_system ?? "esmodule";
  const moduleSystem =
    rawModuleSystem === "es6"
      ? "esmodule"
      : rawModuleSystem === "nodejs"
        ? "commonjs"
        : rawModuleSystem;

  return {
    moduleSystem,
    warnFlags: rawConfig?.warn_flags ?? defaultWarnFlags,
    jsxPreserveMode: Boolean(rawConfig?.jsx_preserve_mode),
    experimentalFeatures: rawConfig?.experimental_features ?? []
  };
}

function formatLocation(item) {
  const row = item?.row ?? 0;
  const column = item?.column ?? 0;
  return row > 0 ? `Line ${row}, ${column}` : "Compiler";
}

function warningToText(item) {
  const prefix = item?.isError ? "error" : "warning";
  const warnNumber = item?.warnNumber == null ? "" : ` ${item.warnNumber}`;
  const message = item?.shortMsg ?? item?.fullMsg ?? "Unknown warning";
  return `${formatLocation(item)}: ${prefix}${warnNumber}: ${message}`;
}

function errorToText(item) {
  const message = item?.shortMsg ?? item?.fullMsg ?? "Unknown compiler error";
  return `${formatLocation(item)}: ${message}`;
}

function parseLocatedPosition(token) {
  const match = /(\d+),\d+\+(\d+)/.exec(token);
  if (match == null) {
    return null;
  }

  return {
    line: Number(match[1]),
    col: Number(match[2])
  };
}

function readFirstLocation(line) {
  const firstOpen = line.indexOf("[");
  if (firstOpen < 0) {
    return null;
  }

  const firstClose = line.indexOf("]", firstOpen + 1);
  if (firstClose < 0) {
    return null;
  }

  const secondOpen = line.indexOf("[", firstClose + 1);
  if (secondOpen < 0) {
    return null;
  }

  const secondClose = line.indexOf("]", secondOpen + 1);
  if (secondClose < 0) {
    return null;
  }

  const start = parseLocatedPosition(line.slice(firstOpen + 1, firstClose));
  const end = parseLocatedPosition(line.slice(secondOpen + 1, secondClose));
  if (start == null || end == null || start.line <= 0 || end.line <= 0) {
    return null;
  }

  return { start, end };
}

function readDebugKind(line) {
  const trimmed = line.trimStart();
  const match = /^([A-Za-z_][A-Za-z0-9_]*|<[^>]+>)/.exec(trimmed);
  return match?.[1] ?? "node";
}

function stripLocationAnnotations(line) {
  return line.replace(
    /\([^()[\]]*\[\d+,\d+\+-?\d+\]\.\.[^()[\]]*\[\d+,\d+\+-?\d+\](?: ghost)?\)/g,
    ""
  );
}

function normalizeDebugLine(line) {
  return stripLocationAnnotations(line).trim().replace(/\s+/g, " ");
}

function scoreOutputLineMatch(locatedLine, outputLine) {
  const probe = normalizeDebugLine(locatedLine);
  const candidate = normalizeDebugLine(outputLine);

  if (probe.length === 0 || candidate.length === 0) {
    return 0;
  }
  if (candidate.includes(probe)) {
    return 2000 + probe.length;
  }
  if (probe.includes(candidate)) {
    return 1000 + candidate.length;
  }

  const probeTokens = new Set(probe.split(/[^A-Za-z0-9_/$]+/).filter(Boolean));
  const candidateTokens = new Set(candidate.split(/[^A-Za-z0-9_/$]+/).filter(Boolean));
  let overlap = 0;
  for (const token of probeTokens) {
    if (candidateTokens.has(token)) {
      overlap += token.length;
    }
  }
  return overlap >= 3 ? overlap : 0;
}

function findOutputLineIndex(locatedLine, outputLines, fallbackIndex) {
  if (outputLines.length === 0) {
    return -1;
  }

  let bestIndex = Math.max(0, Math.min(outputLines.length - 1, fallbackIndex));
  let bestScore = 0;

  for (let i = 0; i < outputLines.length; i += 1) {
    const score = scoreOutputLineMatch(locatedLine, outputLines[i]);
    if (
      score > bestScore ||
      (score === bestScore && Math.abs(i - fallbackIndex) < Math.abs(bestIndex - fallbackIndex))
    ) {
      bestScore = score;
      bestIndex = i;
    }
  }

  return bestScore > 0 ? bestIndex : Math.max(0, Math.min(outputLines.length - 1, fallbackIndex));
}

function parseLocatedDebugSpans(artifact, locatedText, outputText) {
  if (typeof locatedText !== "string" || locatedText.length === 0) {
    return [];
  }

  const locatedLines = locatedText.split("\n");
  const outputLines = typeof outputText === "string" ? outputText.split("\n") : [];
  const lineCountsMatch = locatedLines.length === outputLines.length;
  const spans = [];

  for (let i = 0; i < locatedLines.length; i += 1) {
    const location = readFirstLocation(locatedLines[i]);
    if (location == null) {
      continue;
    }

    const outputIndex = lineCountsMatch ? i : findOutputLineIndex(locatedLines[i], outputLines, i);
    if (outputIndex < 0) {
      continue;
    }

    const outputLine = outputLines[outputIndex] ?? "";
    spans.push({
      id: `debug-${artifact}-${spans.length}`,
      artifact,
      kind: readDebugKind(locatedLines[i]),
      source: {
        startLine: location.start.line,
        startCol: location.start.col,
        endLine: location.end.line,
        endCol: location.end.col
      },
      output: {
        startLine: outputIndex + 1,
        startCol: 0,
        endLine: outputIndex + 1,
        endCol: outputLine.length
      }
    });
  }

  return spans;
}

function collectDebugSpans(result) {
  return [
    ...parseLocatedDebugSpans(
      "parsetree",
      result?.parsetree_located,
      result?.parsetree
    ),
    ...parseLocatedDebugSpans(
      "typedtree",
      result?.typedtree_located,
      result?.typedtree
    ),
    ...parseLocatedDebugSpans(
      "lambda",
      result?.lambda_located,
      result?.lambda
    ),
    ...parseLocatedDebugSpans(
      "lam",
      result?.lam_located,
      result?.lam
    )
  ];
}

function normalizeFailure(result, elapsedMs) {
  const errors = Array.isArray(result?.errors) ? result.errors.map(errorToText) : [];
  const warnings = Array.isArray(result?.warnings) ? result.warnings.map(warningToText) : [];
  const message =
    result?.msg ??
    result?.shortMsg ??
    result?.fullMsg ??
    (errors.length > 0 ? errors[0] : "Compilation failed");

  return {
    ok: false,
    kind: result?.type ?? "error",
    jsCode: "",
    parsetree: "",
    typedtree: "",
    lambda: "",
    lam: "",
    debugSpans: [],
    errors,
    warnings,
    message,
    time: elapsedMs
  };
}

function normalizeSuccess(result, elapsedMs) {
  const fallback =
    "This compiler bundle does not expose this debug dump. Rebuild the local playground bundle from the patched ReScript compiler.";

  return {
    ok: true,
    kind: "success",
    jsCode: result?.js_code ?? "",
    parsetree: result?.parsetree ?? fallback,
    typedtree: result?.typedtree ?? fallback,
    lambda: result?.lambda ?? fallback,
    lam: result?.lam ?? fallback,
    debugSpans: collectDebugSpans(result),
    errors: [],
    warnings: Array.isArray(result?.warnings) ? result.warnings.map(warningToText) : [],
    message: "Compiled successfully",
    time: elapsedMs
  };
}

async function loadRuntimeLibraries(version) {
  const selectedVersion = version || defaultCompilerVersion;
  if (activeLibraryVersion === selectedVersion) {
    return;
  }

  const root = versionRoot(selectedVersion);
  const libraries = ["compiler-builtins"];
  await loadScript(`${root}/compiler-builtins/cmij.js`, { cache: false });

  try {
    await loadScript(`${root}/@rescript/react/cmij.js`, { cache: false });
    libraries.push("@rescript/react");
  } catch {
    // React is optional for this playground shell. The compiler still works for
    // core ReScript examples when this cmij is absent.
  }

  loadedLibrariesByVersion.set(selectedVersion, libraries);
  activeLibraryVersion = selectedVersion;
}

async function ensureCompilerApi(version) {
  const selectedVersion = version || defaultCompilerVersion;
  if (compilerApis.has(selectedVersion)) {
    await loadRuntimeLibraries(selectedVersion);
    return compilerApis.get(selectedVersion);
  }

  const root = versionRoot(selectedVersion);
  await loadScript(`${root}/compiler.js`);
  await loadRuntimeLibraries(selectedVersion);

  const api = globalThis.rescript_compiler;
  if (api == null || typeof api.make !== "function") {
    throw new Error("rescript_compiler global was not registered by compiler.js");
  }

  compilerApis.set(selectedVersion, api);
  return api;
}

async function ensureCompiler(version) {
  const selectedVersion = version || defaultCompilerVersion;
  const api = await ensureCompilerApi(selectedVersion);

  if (compilers.has(selectedVersion)) {
    return compilers.get(selectedVersion);
  }

  const instance = api.make();
  applyConfig(instance, {
    moduleSystem: "esmodule",
    warnFlags: defaultWarnFlags,
    jsxPreserveMode: false,
    experimentalFeatures: []
  });

  compilers.set(selectedVersion, instance);
  return instance;
}

export async function init(version) {
  const selectedVersion = version || defaultCompilerVersion;
  const instance = await ensureCompiler(selectedVersion);
  const config = normalizeConfig(instance.getConfig?.());

  return {
    bundleId: selectedVersion,
    version: instance.version ?? instance.rescript?.version ?? "unknown",
    apiVersion: compilerApis.get(selectedVersion)?.api_version ?? "unknown",
    moduleSystem: config.moduleSystem,
    warnFlags: config.warnFlags,
    jsxPreserveMode: config.jsxPreserveMode,
    experimentalFeatures: config.experimentalFeatures,
    libraries: loadedLibrariesByVersion.get(selectedVersion) ?? ["compiler-builtins"]
  };
}

export async function compile(source, config) {
  const selectedVersion = config?.compilerVersion || defaultCompilerVersion;
  const instance = await ensureCompiler(selectedVersion);
  applyConfig(instance, config);

  const start = performance.now();
  const result = instance.rescript.compile(source);
  const elapsedMs = performance.now() - start;

  if (result?.type === "success") {
    return normalizeSuccess(result, elapsedMs);
  }

  return normalizeFailure(result, elapsedMs);
}
