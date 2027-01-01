// Decky Loader will pass this api in, it's versioned to allow for backwards compatibility.
// @ts-ignore

// Prevents it from being duplicated in output.
const manifest = {"name":"Jedi-ReFrameShade4All","author":"Jedi (OptiScaler by xXJSONDeruloXx, ReShade by itsOwen)","flags":[],"api_version":1,"publish":{"tags":["DLSS","Framegen","upscaling","FSR","reshade","shaders"],"description":"All-in-one: OptiScaler frame generation/upscaling + ReShade (with addons) in a single plugin, with automatic DLL-slot coexistence so both run together.","image":"https://raw.githubusercontent.com/sauliiin/Jedi-ReFrameShade4All/refs/heads/master/assets/optiscaler_final.png"}};
const API_VERSION = 2;
const internalAPIConnection = window.__DECKY_SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED_deckyLoaderAPIInit;
// Initialize
if (!internalAPIConnection) {
    throw new Error('[@decky/api]: Failed to connect to the loader as as the loader API was not initialized. This is likely a bug in Decky Loader.');
}
// Version 1 throws on version mismatch so we have to account for that here.
let api;
try {
    api = internalAPIConnection.connect(API_VERSION, manifest.name);
}
catch {
    api = internalAPIConnection.connect(1, manifest.name);
    console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version 1. Some features may not work.`);
}
if (api._version != API_VERSION) {
    console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version ${api._version}. Some features may not work.`);
}
const callable = api.callable;
const toaster = api.toaster;
const definePlugin = (fn) => {
    return (...args) => {
        // TODO: Maybe wrap this
        return fn(...args);
    };
};

var DefaultContext = {
  color: undefined,
  size: undefined,
  className: undefined,
  style: undefined,
  attr: undefined
};
var IconContext = SP_REACT.createContext && /*#__PURE__*/SP_REACT.createContext(DefaultContext);

var _excluded = ["attr", "size", "title"];
function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }
function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } } return target; }
function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function Tree2Element(tree) {
  return tree && tree.map((node, i) => /*#__PURE__*/SP_REACT.createElement(node.tag, _objectSpread({
    key: i
  }, node.attr), Tree2Element(node.child)));
}
function GenIcon(data) {
  return props => /*#__PURE__*/SP_REACT.createElement(IconBase, _extends({
    attr: _objectSpread({}, data.attr)
  }, props), Tree2Element(data.child));
}
function IconBase(props) {
  var elem = conf => {
    var {
        attr,
        size,
        title
      } = props,
      svgProps = _objectWithoutProperties(props, _excluded);
    var computedSize = size || conf.size || "1em";
    var className;
    if (conf.className) className = conf.className;
    if (props.className) className = (className ? className + " " : "") + props.className;
    return /*#__PURE__*/SP_REACT.createElement("svg", _extends({
      stroke: "currentColor",
      fill: "currentColor",
      strokeWidth: "0"
    }, conf.attr, attr, svgProps, {
      className: className,
      style: _objectSpread(_objectSpread({
        color: props.color || conf.color
      }, conf.style), props.style),
      height: computedSize,
      width: computedSize,
      xmlns: "http://www.w3.org/2000/svg"
    }), title && /*#__PURE__*/SP_REACT.createElement("title", null, title), props.children);
  };
  return IconContext !== undefined ? /*#__PURE__*/SP_REACT.createElement(IconContext.Consumer, null, conf => elem(conf)) : elem(DefaultContext);
}

// THIS FILE IS AUTO GENERATED
function MdOutlineAutoAwesomeMotion (props) {
  return GenIcon({"tag":"svg","attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M14 2H4c-1.1 0-2 .9-2 2v10h2V4h10V2zm4 4H8c-1.1 0-2 .9-2 2v10h2V8h10V6zm2 4h-8c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2v-8c0-1.1-.9-2-2-2zm0 10h-8v-8h8v8z"},"child":[]}]})(props);
}

const checkFGModPath = callable("check_fgmod_path");
const logError = callable("log_error");
const patchGame = callable("patch_game");
const removeOptiScalerOnly = callable("remove_optiscaler_only");

/**
 * Safe wrapper for async operations to handle errors consistently
 * @param operation Async operation to perform
 * @param errorContext Context string for error logging
 */
const safeAsyncOperation = async (operation, errorContext) => {
    try {
        return await operation();
    }
    catch (e) {
        logError(`${errorContext}: ${String(e)}`);
        return undefined;
    }
};

// Helpers shared by the OptiScaler/ReShade sections for reading and writing Steam
// launch options.
// Steam's cached details for an app, which can lag behind; null when it has none.
function cachedAppDetails(appId) {
    try {
        return window.appDetailsStore?.GetAppDetails?.(appId) || null;
    }
    catch (e) {
        return null;
    }
}
/** Read the current launch options for a Steam app id. Rejects when Steam doesn't say: "" would wipe them on the next write. */
function getLaunchOptions(appId) {
    return new Promise((resolve, reject) => {
        let done = false;
        let reg = null;
        let timer = null;
        const finish = (details) => {
            if (done)
                return;
            done = true;
            clearTimeout(timer);
            try {
                reg?.unregister();
            }
            catch (e) { }
            if (details)
                resolve(details.strLaunchOptions || "");
            else
                reject(new Error("Steam didn't return the launch options. Try again."));
        };
        timer = setTimeout(() => finish(cachedAppDetails(appId)), 1500);
        try {
            reg = SteamClient.Apps.RegisterForAppDetails(appId, finish);
            if (done)
                reg?.unregister();
        }
        catch (e) {
            finish(cachedAppDetails(appId));
        }
    });
}
// The MAKO launch wrapper; Steam runs it in front of the game.
const LSFG_WRAPPER = "~/.jedi-lsfg";
// Wrappers from decky-lsfg-vk and MAKO Decky: two frame generation layers on one game don't work together.
const LEGACY_LSFG_WRAPPER = /^(?:~\/\.?lsfg|~\/\.local\/bin\/(?:lsfg|lsfg-vk-experimental|mako-run|mako-launch)|mako-run|mako-launch|\/home\/[^/]+\/(?:\.?lsfg|\.local\/bin\/(?:lsfg|lsfg-vk-experimental|mako-run|mako-launch)))$/;
function hasLsfgWrapper(opts) {
    const tokens = (opts || "").trim().split(/\s+/);
    const command = tokens.indexOf("%command%");
    return command > 0 && tokens[command - 1] === LSFG_WRAPPER;
}
// Puts ~/.jedi-lsfg right before %command% (on) or takes it out (off), keeping the rest of the launch options.
function withLsfgWrapper(opts, enabled) {
    const tokens = (opts || "").trim().split(/\s+/).filter((t) => t && t !== LSFG_WRAPPER && !LEGACY_LSFG_WRAPPER.test(t));
    if (enabled) {
        let command = tokens.indexOf("%command%");
        if (command < 0) {
            // Like Steam: leading NAME=value assignments stay in front of the command.
            command = 0;
            while (command < tokens.length && /^[A-Za-z_][A-Za-z0-9_]*=/.test(tokens[command]))
                command++;
            tokens.splice(command, 0, "%command%");
        }
        tokens.splice(command, 0, LSFG_WRAPPER);
    }
    const next = tokens.join(" ");
    return next === "%command%" ? "" : next;
}
// For writers that rebuild the launch options from scratch: keeps ~/.jedi-lsfg when the game had it.
function setLaunchOptionsKeepingLsfg(appId, options, current) {
    const next = hasLsfgWrapper(current) ? withLsfgWrapper(options, true) : options;
    SteamClient.Apps.SetAppLaunchOptions(appId, next);
    return next;
}

// Shared constants for the application
const PLUGIN_TITLE = "Jedi ReFrameShade4All";
// The panel's palette: state colors, section titles and the two main buttons' outline. Regular text keeps Steam's color.
const COLORS = { ok: "#22d3ee", warn: "#fde047", error: "#ff5c93", title: "#c084fc", muted: "#9aa7bd" };
// Scoped to the panel's wrapper: the Quick Access menu is shared with other plugins. If a Steam update renames its
// classes, these parts just go back to Steam's look. The outline is an image on the button's own border: a ::before
// layer doesn't show on the device, and without its dark fill the button is all accent and its text can't be read.
function panelCss() {
    const title = DFL.quickAccessControlsClasses?.PanelSectionTitle;
    const button = (scope = "", state = "") => `.jedi-panel ${scope} .DialogButton:not(.DialogDropDown)${state}`;
    const focused = (scope = "", suffix = "") => `${button(scope, `.gpfocus${suffix}`)}, ${button(scope, `:focus${suffix}`)}`;
    const corners = "polygon(0 0, calc(100% - 9px) 0, 100% 9px, 100% 100%, 9px 100%, 0 calc(100% - 9px))";
    const outline = (color) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='30' height='30'><path d='M.5 .5H20.5L29.5 9.5V29.5H9.5L.5 20.5Z' fill='none' stroke='${color}'/></svg>`)}") 9 / 9px`;
    return `
${title ? `.jedi-panel .${title} { color: ${COLORS.title} !important; padding-bottom: 4px; border-bottom: 1px solid transparent; border-image: linear-gradient(90deg, ${COLORS.ok}, ${COLORS.error}) 1; }` : ""}
${button()} { background: transparent !important; color: #e8ebf0 !important; border: 1px solid transparent !important; border-image: ${outline(COLORS.title)} !important; border-radius: 0 !important; box-shadow: none !important; letter-spacing: 0.3px; clip-path: ${corners}; }
${button(".jedi-cta")} { background: linear-gradient(90deg, rgba(34, 211, 238, 0.24), rgba(34, 211, 238, 0.06)) !important; color: ${COLORS.ok} !important; border-image: ${outline(COLORS.ok)} !important; font-weight: 600; }
${button(".jedi-cta-danger")} { background: linear-gradient(90deg, rgba(255, 92, 147, 0.2), rgba(255, 92, 147, 0.05)) !important; color: ${COLORS.error} !important; border-image: ${outline(COLORS.error)} !important; font-weight: 600; }
${focused()} { background: ${COLORS.ok} !important; color: #0b0f1a !important; border-image: none !important; }
${focused(".jedi-cta")} { background: ${COLORS.ok} !important; color: #0b0f1a !important; border-image: none !important; }
${focused(".jedi-cta-danger")} { background: ${COLORS.error} !important; color: #0b0f1a !important; border-image: none !important; }
${focused("", " *")} { color: inherit !important; }
${button("", "[disabled]")}, ${button("", ".Disabled")} { opacity: 0.5; }
`;
}
// What happened stays in the panel until the next action. `done` also shows a toast, for long operations that can
// finish with the menu closed.
function useNotice() {
    const [notice, setNotice] = SP_REACT.useState(null);
    const ok = (text) => setNotice({ text, success: true });
    return [notice, {
            progress: (text) => setNotice({ text }),
            ok,
            done: (text) => {
                ok(text);
                toaster.toast({ title: PLUGIN_TITLE, body: text.split("\n")[0] });
            },
            fail: (text) => setNotice({ text, error: true }),
            clear: () => setNotice(null),
        }];
}
function NoticeRow({ notice }) {
    if (!notice)
        return null;
    return (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
        window.SP_REACT.createElement("div", { style: { padding: "12px", marginTop: "8px", backgroundColor: "var(--decky-selected-ui-bg)", borderRadius: "4px", whiteSpace: "pre-wrap", wordBreak: "break-word", color: notice.error ? COLORS.error : notice.success ? COLORS.ok : undefined } }, `${notice.error ? "❌ " : notice.success ? "✅ " : ""}${notice.text}`)));
}
// Proxy DLL name options for OptiScaler injection
const PROXY_DLL_OPTIONS = [
    { value: "dxgi.dll", label: "dxgi.dll (default)", hint: "Works for most DX12 games. Default." },
    { value: "winmm.dll", label: "winmm.dll", hint: "Use when dxgi.dll conflicts with an existing game file." },
    { value: "version.dll", label: "version.dll", hint: "Common fallback; works well with many launchers." },
    { value: "dbghelp.dll", label: "dbghelp.dll", hint: "Use for debug helper hook paths." },
    { value: "winhttp.dll", label: "winhttp.dll", hint: "Use when other DLL names conflict." },
    { value: "wininet.dll", label: "wininet.dll", hint: "Use when other DLL names conflict." },
    { value: "OptiScaler.asi", label: "OptiScaler.asi", hint: "For ASI loaders. Requires an ASI loader already installed in the game." },
];
const DEFAULT_PROXY_DLL = "dxgi.dll";
// 4.1.2 Lite, Cyboman's 4.1.2 Exact and Lite Lossy, 4.0.2c and HLX in one game, picked in OptiScaler's menu.
const DEFAULT_FSR4_VARIANT = "deck-all";

function OptiScalerControls({ fgmodInfo, fsr4Variant = DEFAULT_FSR4_VARIANT, appid = "", }) {
    const [applying, setApplying] = SP_REACT.useState(false);
    const [removingOnly, setRemovingOnly] = SP_REACT.useState(false);
    const [notice, say] = useNotice();
    const [dllName, setDllName] = SP_REACT.useState(DEFAULT_PROXY_DLL);
    const handleApplyOnlyOpti = async () => {
        if (!appid)
            return;
        try {
            setApplying(true);
            say.progress("Applying OptiScaler…");
            const current = await getLaunchOptions(parseInt(appid, 10));
            const r = await patchGame(appid, dllName, current, fsr4Variant);
            if (r.status === "success") {
                if (r.launch_options)
                    setLaunchOptionsKeepingLsfg(parseInt(appid, 10), r.launch_options, current);
                say.done(`OptiScaler applied.${r.launch_options ? "\nLaunch options set." : ""}`);
            }
            else {
                say.fail(r.message || "Failed");
            }
        }
        catch (e) {
            say.fail(String(e));
            await logError(`OptiScalerControls: ${String(e)}`);
        }
        finally {
            setApplying(false);
        }
    };
    // Takes OptiScaler out of the chosen game while leaving ReShade patched: the
    // backend re-links ReShade afterwards and hands back the remaining overrides.
    const handleRemoveOnlyOpti = async () => {
        if (!appid)
            return;
        try {
            setRemovingOnly(true);
            say.progress("Removing OptiScaler…");
            const current = await getLaunchOptions(parseInt(appid, 10));
            const r = await removeOptiScalerOnly(appid, current);
            if (r.status === "success") {
                setLaunchOptionsKeepingLsfg(parseInt(appid, 10), r.launch_options || "", current);
                say.done(`${r.message || "OptiScaler removed."}\nLaunch options ${r.launch_options ? "updated" : "cleared"}.`);
            }
            else {
                say.fail(r.message || "Failed");
            }
        }
        catch (e) {
            say.fail(String(e));
            await logError(`OptiScalerControls: ${String(e)}`);
        }
        finally {
            setRemovingOnly(false);
        }
    };
    return (window.SP_REACT.createElement(DFL.PanelSection, { title: "Framegen Management" },
        fgmodInfo?.version && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement("div", { style: { color: COLORS.ok } },
                "OptiScaler bundled",
                window.SP_REACT.createElement("div", { style: { fontSize: "0.85em", color: COLORS.muted, marginTop: "4px" } }, fgmodInfo.version)))),
        window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement(DFL.DropdownItem, { layout: "below", label: "Proxy DLL name", description: PROXY_DLL_OPTIONS.find((o) => o.value === dllName)?.hint, menuLabel: "Proxy DLL name", selectedOption: dllName, rgOptions: PROXY_DLL_OPTIONS.map((o) => ({ data: o.value, label: o.label })), onChange: (option) => setDllName(String(option.data)) })),
        appid ? (window.SP_REACT.createElement(window.SP_REACT.Fragment, null,
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: handleApplyOnlyOpti, disabled: applying || removingOnly }, applying ? "Applying…" : "Apply only OptiScaler")),
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: handleRemoveOnlyOpti, disabled: applying || removingOnly }, removingOnly ? "Removing…" : "Remove only OptiScaler")))) : (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement("div", { style: { fontSize: "0.85em", color: COLORS.ok } }, "Pick a game above to apply or remove it."))),
        window.SP_REACT.createElement(NoticeRow, { notice: notice })));
}

const listInstalledGames = callable("list_installed_games");
const getCombinedGameStatus = callable("get_combined_game_status");
const patchAllGame = callable("patch_all_game");
const unpatchAllGame = callable("unpatch_all_game");
const getCachyosFsr4Status = callable("get_cachyos_fsr4_status");
const installProtonLatest = callable("install_proton_latest");
// "" when Proton-CachyOS downloads that FSR 4 version itself, else the path of the plugin's copy.
const getProtonFsr4Fallback = callable("get_proton_fsr4_fallback");
const getProtonLiteProgress = callable("get_proton_lite_progress");
// Up to 1.1.42 the Lite toggle had its own patched Proton; its copies' internal names end with this.
const LITE_TOOL_SUFFIX = "-jedi-fsr4lite";
// Proton-CachyOS Latest, the Proton FSR4 toggle's Proton (the newest release, not patched).
const LATEST_TOOL_NAME = "proton-cachyos-jedi-latest";
const LATEST_TOOL_LABEL = "Proton-CachyOS Latest";
// A Proton the plugin installed: the game's own Proton is the one remembered before switching to it.
function isJediTool(name) {
    return (name || "").endsWith(LITE_TOOL_SUFFIX) || name === LATEST_TOOL_NAME;
}
const rememberCompatTool = callable("remember_compat_tool");
const getProtonPending = callable("get_lite_proton_pending");
const setProtonPending = callable("set_lite_proton_pending");
const getLsfgStatus = callable("get_lsfg_status");
const enableLsfg = callable("enable_lsfg");
const disableLsfg = callable("disable_lsfg");
const setLsfgTargetFps = callable("set_lsfg_target_fps");
// A newer MAKO Renderer is only offered: the backend never updates an installed one by itself.
const getMakoUpdateStatus = callable("get_mako_update_status");
const updateMakoRenderer = callable("update_mako_renderer");
// MAKO target FPS: the slider only saves the value it settles on (each save rewrites MAKO's profiles).
const LSFG_FPS_MIN = 60;
const LSFG_FPS_MAX = 120;
const LSFG_SAVE_DEBOUNCE_MS = 300;
const LSFG_FPS_NOTCHES = [60, 90, 120].map((value, notchIndex) => ({ notchIndex, label: String(value), value }));
// Steam's CompatManager service replaced SteamClient.Apps.GetAvailableCompatTools (same request as
// decky-wine-cellar's steamCompat.ts). Only the tool names are read from its protobuf answer.
class CompatToolsResponse {
    tools = [];
    static deserializeBinaryFromReader(response, reader) {
        while (reader.nextField() && !reader.isEndGroup()) {
            if (reader.getFieldNumber() !== 1 && reader.getFieldNumber() !== 2) {
                reader.skipField();
                continue;
            }
            const tool = { strToolName: "" };
            reader.readMessage(tool, (item, fields) => {
                while (fields.nextField() && !fields.isEndGroup()) {
                    if (fields.getFieldNumber() === 1)
                        item.strToolName = fields.readString();
                    else
                        fields.skipField();
                }
            });
            if (tool.strToolName)
                response.tools.push(tool);
        }
    }
}
async function compatManagerTools(appId) {
    const transport = DFL.findModuleExport((e) => e?.SendMsg && e?.GetConnectionDetails);
    const message = DFL.findModuleExport((e) => e?.Init && e?.InitFromMsg && e?.InitFromPacket);
    const protobuf = DFL.findModule((m) => m?.BinaryWriter && m?.BinaryReader);
    if (!transport || !message || !protobuf)
        throw new Error("CompatManager not found");
    class CompatToolsRequest {
        serializeBinary() {
            const writer = new protobuf.BinaryWriter();
            writer.writeUint32(1, appId);
            return writer.getResultBuffer();
        }
    }
    const response = await transport.SendMsg("CompatManager.GetCompatTools#1", message.Init(CompatToolsRequest), CompatToolsResponse, { ePrivilege: 1, eClientExecutionSite: 2 });
    if (!response.BIsValid() || !response.BSuccess())
        throw new Error(response.GetErrorMessage());
    return response.Body().tools;
}
// The tools Steam lists for a game, or null when it doesn't say (a game always has some, so empty is no answer).
async function listedCompatTools(appId) {
    for (const source of [compatManagerTools, (id) => SteamClient.Apps.GetAvailableCompatTools(id)]) {
        try {
            const tools = await Promise.race([source(appId), new Promise((resolve) => setTimeout(() => resolve(null), 3000))]);
            if (tools?.length)
                return tools;
        }
        catch (e) {
            await logError(`listedCompatTools: ${String(e)}`).catch(() => null);
        }
    }
    return null;
}
function isCachyosTool(name, label) {
    return /cachyos/.test(`${name} ${label}`.toLowerCase().replace(/[-_\s]/g, ""));
}
// Sets a Proton the plugin installed for the game once Steam lists it (Steam picks up new tools on restart).
// When Steam doesn't say what it lists, it's set anyway: the dialog asks the user to check it.
async function selectJediProton(appid, status, toolName, label) {
    if (!toolName)
        return null;
    if (status.tool_name === toolName)
        return status;
    const tools = await listedCompatTools(parseInt(appid, 10));
    if (tools && !tools.some((t) => t.strToolName === toolName))
        return null;
    // Moving between the plugin's Protons keeps the Proton the game had before either of them.
    const fromJedi = isJediTool(status.tool_name);
    if (!fromJedi)
        await rememberCompatTool(appid, status.tool_name || "");
    SteamClient.Apps.SpecifyCompatTool(parseInt(appid, 10), toolName);
    return { ...status, supported: true, previous_tool: fromJedi ? status.previous_tool : status.tool_name || "", tool_name: toolName, tool_label: label };
}
function selectLatestProton(appid, status) {
    return selectJediProton(appid, status, status?.latest_tool_name, status?.latest_proton || LATEST_TOOL_LABEL);
}
function onLatestProton(status) {
    return !!status?.latest_tool_name && status.tool_name === status.latest_tool_name;
}
// The plugin's DLL for a choice whose version Proton-CachyOS can't download, or "" (the usual case).
async function fsr4Fallback(choice) {
    const { version } = FSR4_CHOICES[choice] || {};
    if (!version)
        return "";
    const r = await getProtonFsr4Fallback(version);
    if (r.status !== "success")
        throw new Error(r.message || `FSR ${version} isn't available.`);
    return r.path;
}
// The game's Proton can run this choice: 4.1.2's models need a release that takes PROTON_FSR4_MODEL, and
// the releases that do are also the ones that take a DLL by path.
function protonRunsChoice(status, choice, dll = "") {
    return dll || FSR4_CHOICES[choice]?.model ? !!status?.model_tools?.includes(status.tool_name) : !!status?.supported;
}
// The game's Proton as Steam has it right now, or null for Steam's default. config.vdf can lag behind, and so
// can appDetailsStore, so that one is only the fallback.
function liveCompatTool(appId) {
    return new Promise((resolve) => {
        let done = false;
        let reg = null;
        const cached = () => cachedAppDetails(appId);
        const finish = (details) => {
            if (done)
                return;
            done = true;
            try {
                reg?.unregister();
            }
            catch (e) { }
            resolve(details?.strCompatToolName ? { name: details.strCompatToolName, label: details.strCompatToolDisplayName || details.strCompatToolName } : null);
        };
        try {
            reg = SteamClient.Apps.RegisterForAppDetails(appId, finish);
            if (done)
                reg?.unregister();
        }
        catch (e) {
            finish(cached());
        }
        setTimeout(() => finish(cached()), 1500);
    });
}
// The backend's status with the game's live Proton.
function withLiveCompatTool(status, live) {
    const s = status || { supported: false };
    if (!live)
        return s;
    return {
        ...s,
        tool_name: live.name,
        tool_label: live.label,
        supported: isCachyosTool(live.name, live.label),
    };
}
async function getProtonStatus(id) {
    const [r, live] = await Promise.all([
        getCachyosFsr4Status(id).catch((e) => logError(`SteamGameCombinedSection -> cachyos status: ${String(e)}`).then(() => null)),
        liveCompatTool(parseInt(id, 10)),
    ]);
    return withLiveCompatTool(r, live);
}
// Steam lists a new Proton after a restart: this sets it for the games the Proton FSR4 toggle left waiting.
// Steam may still be starting when the plugin loads, so it tries a few times.
const PENDING_TRIES = 6;
const PENDING_RETRY_MS = 5000;
async function selectPendingProton(attempt = 1) {
    let selected = false;
    let waiting = false;
    for (const id of await getProtonPending()) {
        const current = await getLaunchOptions(parseInt(id, 10)).catch(() => "");
        if (!fsr4ChoiceIn(current)) {
            // The toggle was turned off, unless these are empty because Steam hasn't answered yet.
            if (current || attempt >= PENDING_TRIES)
                await setProtonPending(id, false);
            else
                waiting = true;
            continue;
        }
        const status = await getProtonStatus(id);
        const ready = onLatestProton(status);
        if (ready || await selectLatestProton(id, status)) {
            await setProtonPending(id, false);
            selected = selected || !ready;
        }
        else {
            waiting = true;
        }
    }
    if (selected)
        toaster.toast({ title: PLUGIN_TITLE, body: `${LATEST_TOOL_LABEL} set.` });
    if (waiting && attempt < PENDING_TRIES)
        setTimeout(() => void selectPendingProton(attempt + 1).catch((e) => logError(`selectPendingProton: ${String(e)}`)), PENDING_RETRY_MS);
}
// Asks the user to check the game's Proton (ready: it's set), or to restart Steam so Steam lists it.
function showProtonModal(status, label, ready) {
    if (ready) {
        DFL.showModal(window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: "Check the Proton", strDescription: `Confirm "${status.tool_label}" is selected in the game's Properties → Compatibility.`, strOKButtonText: "Done", bAlertDialog: true }));
        return;
    }
    DFL.showModal(window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: "Restart Steam", strDescription: `"${label}" installed. Restart Steam to finish.`, strOKButtonText: "Restart Steam", strCancelButtonText: "Later", onOK: () => SteamClient.User.StartRestart(false) }));
}
const FSR4_UPGRADE_ENV = "FSR4_UPGRADE";
const FSR4_INDICATOR_ENV = "PROTON_FSR4_INDICATOR";
// Which amdxcffx64.dll version Proton-CachyOS puts in the prefix (it also turns FSR4_UPGRADE on)...
const PROTON_FSR4_UPGRADE_ENV = "PROTON_FSR4_UPGRADE";
// ...and which of 4.1.2's models that DLL runs. Without it, a Steam Deck gets the full INT8 one.
const PROTON_FSR4_MODEL_ENV = "PROTON_FSR4_MODEL";
// What the Proton FSR4 toggle offers, in the dropdown's order.
const FSR4_CHOICES = {
    lite: { label: "FSR 4.1.2 Lite", version: "4.1.2", model: "int8_lite" },
    // RDNA2's build of the full network: RDNA3's gives the same picture, and isn't faster on RDNA3 either.
    full: { label: "FSR 4.1.2 Full", version: "4.1.2", model: "int8_rdna2" },
    v411: { label: "FSR 4.1.1", version: "4.1.1", dll: "amdxcffx64_valve_2.3.0.2913.dll" },
};
const DEFAULT_FSR4_CHOICE = "lite";
const FSR4_CHOICE_OPTIONS = Object.entries(FSR4_CHOICES).map(([data, { label }]) => ({ data, label }));
// The plugin's DLLs, which PROTON_FSR4_UPGRADE gets by path when Proton-CachyOS can't download the version.
// Up to 1.1.42 the Lite toggle always did that, without a model.
const FSR4_LITE_DIR = "/fgmod-proton-fsr4/";
// Adds/removes NAME=value while keeping the rest of the launch options.
function withLaunchEnv(opts, name, enabled, value = "1") {
    const rest = (opts || "").replace(new RegExp(`(^|\\s)${name}=\\S*`, "g"), " ").trim().replace(/\s+/g, " ");
    if (!enabled)
        return rest === "%command%" ? "" : rest;
    if (!rest)
        return `${name}=${value} %command%`;
    return rest.includes("%command%") ? `${name}=${value} ${rest}` : `${name}=${value} %command% ${rest}`;
}
function hasLaunchEnv(opts, name) {
    return new RegExp(`(^|\\s)${name}=1(\\s|$)`).test(opts || "");
}
function launchEnvValue(opts, name) {
    return (opts || "").match(new RegExp(`(?:^|\\s)${name}=(\\S+)`))?.[1] || "";
}
// The plugin's DLL the launch options point at, or "".
function fsr4DllIn(opts) {
    const value = launchEnvValue(opts, PROTON_FSR4_UPGRADE_ENV);
    return value.includes(FSR4_LITE_DIR) ? value : "";
}
// True for the launch options of the Lite toggle up to 1.1.42.
function hasInjectedLite(opts) {
    const dll = fsr4DllIn(opts);
    return !!dll && !dll.endsWith(FSR4_CHOICES.v411.dll) && !launchEnvValue(opts, PROTON_FSR4_MODEL_ENV);
}
// The FSR4_CHOICES key the launch options have, or "" when Proton FSR4 is off (or set by hand to something else).
function fsr4ChoiceIn(opts) {
    if (hasInjectedLite(opts))
        return "lite";
    const dll = fsr4DllIn(opts);
    const version = dll ? (dll.endsWith(FSR4_CHOICES.v411.dll) ? "4.1.1" : "4.1.2") : launchEnvValue(opts, PROTON_FSR4_UPGRADE_ENV);
    const model = launchEnvValue(opts, PROTON_FSR4_MODEL_ENV);
    // Proton-CachyOS FSR4's toggle up to 1.1.42: the full network, with the build Proton picks.
    if (!version && !model)
        return hasLaunchEnv(opts, FSR4_UPGRADE_ENV) ? "full" : "";
    return Object.keys(FSR4_CHOICES).find((key) => FSR4_CHOICES[key].version === version && (FSR4_CHOICES[key].model || "") === model) || "";
}
// Sets an FSR4_CHOICES key; "" turns Proton FSR4 off. dll: the plugin's copy to use instead of Proton's download.
function withFsr4Choice(opts, choice, dll = "") {
    let next = opts;
    // FSR4_MODEL is PROTON_FSR4_MODEL's other name and wins over it.
    for (const name of [FSR4_UPGRADE_ENV, PROTON_FSR4_UPGRADE_ENV, PROTON_FSR4_MODEL_ENV, "FSR4_MODEL"])
        next = withLaunchEnv(next, name, false);
    const { version, model } = FSR4_CHOICES[choice] || {};
    if (model)
        next = withLaunchEnv(next, PROTON_FSR4_MODEL_ENV, true, model);
    return version ? withLaunchEnv(next, PROTON_FSR4_UPGRADE_ENV, true, dll || version) : next;
}
// What the game's HelixSR folder and helixsr.log say (helixsr.log appears once OptiScaler loads HelixSR).
function HelixSRGameStatus({ info }) {
    const lines = [];
    if (!info.configured) {
        lines.push({ color: COLORS.warn, text: "OptiScaler.ini no longer points at HelixSR. Press Patch All." });
    }
    if (info.log_status === "error") {
        lines.push({ color: COLORS.error, text: `HelixSR loaded, but its network isn't running.${info.errors?.length ? `\n${info.errors.join("\n")}` : ""}` });
    }
    else if (info.log_status === "loaded") {
        lines.push({ color: undefined, text: `HelixSR ${info.version || ""} loaded. Pick it in OptiScaler (Insert).` });
    }
    else if (info.log_status !== "running") {
        lines.push({ color: undefined, text: info.selectable
                ? `HelixSR ${info.version || ""} ready. Pick HLX DLSS in OptiScaler (Insert).`
                : `HelixSR ${info.version || ""} ready. Start the game and pick DLSS.` });
    }
    if (!lines.length)
        return null;
    return (window.SP_REACT.createElement("div", { style: { fontSize: "0.85em", whiteSpace: "pre-wrap", wordBreak: "break-word" } }, lines.map((l, i) => (window.SP_REACT.createElement("div", { key: i, style: { color: l.color, opacity: l.color ? 1 : 0.8 } }, l.text)))));
}
const getHelixSRStatus = callable("get_helixsr_status");
const installLatestHelixSR = callable("install_latest_helixsr");
const cancelHelixSRSetup = callable("cancel_helixsr_setup");
const formatElapsed = (seconds) => {
    const s = Math.max(0, Math.floor(seconds || 0));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
// HelixSR runtime: shows whether the newest HelixSR release is installed and, if not,
// downloads it and builds its network on this device (replacing the installed one).
function HelixSRPanel() {
    const [info, setInfo] = SP_REACT.useState(null);
    const [working, setWorking] = SP_REACT.useState(false);
    const [notice, say] = useNotice();
    const refresh = async () => {
        try {
            setInfo(await getHelixSRStatus(true));
        }
        catch (e) {
            await logError(`HelixSRPanel -> status: ${String(e)}`);
        }
    };
    const building = info?.setup?.state === "running";
    const download = info?.download;
    const downloading = Boolean(download?.active);
    const busy = building || downloading;
    SP_REACT.useEffect(() => {
        void refresh();
    }, []);
    SP_REACT.useEffect(() => {
        if (!busy)
            return () => { };
        const id = setInterval(() => void refresh(), 1500);
        return () => clearInterval(id);
    }, [busy]);
    const doInstall = async () => {
        try {
            setWorking(true);
            say.progress("Checking the latest HelixSR release…");
            const r = await installLatestHelixSR();
            if (r.status === "success")
                say.done(r.message || "Done");
            else
                say.fail(r.message || "Failed");
        }
        catch (e) {
            say.fail(String(e));
        }
        finally {
            setWorking(false);
            await refresh();
        }
    };
    const handleInstall = () => {
        DFL.showModal(window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: `${info?.installed ? "Update to" : "Install"} ${info?.latest_label || "HelixSR"}?`, strDescription: "Downloads NVIDIA's DLSS DLL (NVIDIA's license applies), builds HelixSR here and deletes the DLL. About 10 minutes: keep the device plugged in and awake.", strOKButtonText: "Download and build", strCancelButtonText: "Cancel", onOK: () => void doInstall() }));
    };
    const handleCancel = async () => {
        try {
            const r = await cancelHelixSRSetup();
            if (r.status === "success")
                say.done(r.message);
            else
                say.fail(r.message || "Failed");
        }
        catch (e) {
            say.fail(String(e));
        }
        finally {
            await refresh();
        }
    };
    const setup = info?.setup;
    // Full release names: "HelixSR 3.2.0 (pre-release)", or "(re-uploaded …)" for a new zip under the same tag.
    const installedName = info?.installed_label || `HelixSR ${info?.installed_version || ""}`.trim();
    const updateWaiting = Boolean(info?.installed && !info.up_to_date && info.latest_label);
    // Up to date, there's nothing to say: this only shows for an update or when HelixSR isn't installed.
    const installedLine = !info
        ? ""
        : info.installed
            ? updateWaiting
                ? `${installedName} installed — ${info.latest_label} available`
                : ""
            : `HelixSR not installed${info.latest_label ? ` (latest: ${info.latest_label})` : ""}`;
    const hasStatus = installedLine || info?.message || setup?.state === "failed" || download?.error || setup?.state === "stopped";
    const showInstallButton = info && !busy && !info.up_to_date;
    const mb = (bytes) => `${((bytes || 0) / 1048576).toFixed(0)} MB`;
    const downloadText = !downloading
        ? ""
        : download.phase === "verifying"
            ? "Verifying the download (SHA256)…"
            : download.phase === "extracting"
                ? "Extracting…"
                : download.total
                    ? `Downloading: ${mb(download.bytes)} of ${mb(download.total)}`
                    : `Downloading: ${mb(download.bytes)}`;
    const downloadProgress = !downloading
        ? 0
        : download.phase === "downloading"
            ? (download.total ? Math.min(99, Math.floor((download.bytes / download.total) * 100)) : 0)
            : 100;
    return (window.SP_REACT.createElement(window.SP_REACT.Fragment, null,
        hasStatus && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement("div", { style: { fontSize: "0.85em" } },
                installedLine && window.SP_REACT.createElement("div", { style: { color: updateWaiting ? COLORS.warn : undefined } }, installedLine),
                info?.message && window.SP_REACT.createElement("div", { style: { opacity: 0.7, marginTop: "2px" } }, info.message),
                setup?.state === "failed" && (window.SP_REACT.createElement("div", { style: { color: COLORS.error, marginTop: "4px", whiteSpace: "pre-wrap", wordBreak: "break-word" } },
                    "The last HelixSR build failed.",
                    (setup.errors || []).length > 0 ? `\n${setup.errors.join("\n")}` : "",
                    `\nLog: ${setup.log_path}`)),
                download?.error && (window.SP_REACT.createElement("div", { style: { color: COLORS.error, marginTop: "4px", whiteSpace: "pre-wrap", wordBreak: "break-word" } }, `${download.label || `HelixSR ${download.version || ""}`} download failed: ${download.error}`)),
                setup?.state === "stopped" && (window.SP_REACT.createElement("div", { style: { opacity: 0.7, marginTop: "4px" } }, "The last build was interrupted. Start it again."))))),
        downloading && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement(DFL.ProgressBarWithInfo, { layout: "below", bottomSeparator: "none", indeterminate: download.phase === "downloading" && !download.total,nProgress: downloadProgress, sOperationText: downloadText, description: "You can close this menu." }))),
        building && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement(DFL.ProgressBarWithInfo, { layout: "below", bottomSeparator: "none", nProgress: setup.progress || 0, sOperationText: setup.phase || "Building HelixSR…", sTimeRemaining: setup.elapsed != null ? formatElapsed(setup.elapsed) : undefined, description: "About 10 minutes. You can close this menu." }))),
        showInstallButton && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: handleInstall, disabled: working }, working
                ? "Starting…"
                : info.installed
                    ? `Update to ${info.latest_label || "the latest HelixSR"}`
                    : `Install ${info.latest_label || "HelixSR"}`))),
        building && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: handleCancel }, "Cancel HelixSR build"))),
        window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement("div", { style: { fontSize: "0.8em", color: COLORS.ok } }, "After installing or updating, press Patch All.")),
        window.SP_REACT.createElement(NoticeRow, { notice: notice })));
}
// The game's library icon from Steam's own store, as the library shows it. A non-Steam shortcut's icon loads after
// the first request, so the lookup tries again a few times.
const ICON_TRIES = 6;
const ICON_RETRY_MS = 500;
function GameIcon({ appid }) {
    const [url, setUrl] = SP_REACT.useState("");
    SP_REACT.useEffect(() => {
        let timer, tries = 0;
        setUrl("");
        const look = () => {
            try {
                const store = window.appStore;
                const app = store?.GetAppOverviewByAppID?.(Number(appid));
                const found = app && store.GetIconURLForApp ? store.GetIconURLForApp(app) : "";
                if (found)
                    setUrl(found);
                else if (store?.GetAppOverviewByAppID && ++tries < ICON_TRIES)
                    timer = setTimeout(look, ICON_RETRY_MS);
            }
            catch (e) {
                setUrl("");
            }
        };
        look();
        return () => clearTimeout(timer);
    }, [appid]);
    return (window.SP_REACT.createElement("span", { style: { width: "1.6em", height: "1.6em", flex: "none", borderRadius: "3px", overflow: "hidden", backgroundColor: "rgba(255,255,255,0.08)" } },
        url && window.SP_REACT.createElement("img", { src: url, alt: "", style: { display: "block", width: "100%", height: "100%", objectFit: "contain" }, onError: () => setUrl("") })));
}
function GameLabel({ game }) {
    return (window.SP_REACT.createElement("span", { style: { display: "flex", alignItems: "center", gap: "8px", minWidth: 0 } },
        window.SP_REACT.createElement(GameIcon, { appid: game.appid }),
        window.SP_REACT.createElement("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, game.non_steam ? `${game.name} · non-Steam` : game.name)));
}
// A background job's steps, DOS style. It only shows while they run: the result box says how they ended.
function TerminalBox({ progress }) {
    // The last line turns all the time: some steps (checking, extracting) have nothing to measure.
    const [turn, setTurn] = SP_REACT.useState(0);
    SP_REACT.useEffect(() => {
        const id = setInterval(() => setTurn((n) => (n + 1) % 4), 250);
        return () => clearInterval(id);
    }, []);
    const lines = (progress?.lines || []).map((line) => `C:\\> ${line}`);
    const mb = (bytes) => ((bytes || 0) / 1048576).toFixed(0);
    // Either bytes of a total (Proton-CachyOS) or a percentage with its own detail (Flatpak).
    const percent = progress?.total ? Math.min(100, Math.floor((progress.bytes / progress.total) * 100)) : progress?.percent;
    const detail = progress?.total ? `${mb(progress.bytes)}/${mb(progress.total)} MB` : progress?.detail || "";
    if (percent != null) {
        const filled = Math.floor(percent / 10);
        lines.push(`[${"#".repeat(filled)}${".".repeat(10 - filled)}] ${percent}% ${detail}`.trimEnd());
    }
    lines.push("|/-\\"[turn]);
    return (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
        window.SP_REACT.createElement("div", { style: { display: "flex", flexDirection: "column", justifyContent: "flex-end", boxSizing: "border-box", height: "calc(7.8em + 18px)", overflow: "hidden", padding: "8px", backgroundColor: "#000", color: "#c0c0c0", border: "1px solid #c0c0c0", fontFamily: "'Courier New', 'DejaVu Sans Mono', monospace", fontSize: "0.75em", lineHeight: "1.3", whiteSpace: "pre-wrap", wordBreak: "break-word" } }, lines.map((line, i) => (window.SP_REACT.createElement("div", { key: i, style: { flexShrink: 0 } }, line))))));
}
// advancedToggle/advancedSections come from MainContent: the game section draws them so its Proton-CachyOS
// toggles can sit in the Advanced area while their state stays here.
function SteamGameCombinedSection({ fsr4Variant, appid, setAppid, addon, advanced, onEnginesChanged, advancedToggle, advancedSections, }) {
    const [games, setGames] = SP_REACT.useState([]);
    const [status, setStatus] = SP_REACT.useState(null);
    const [busy, setBusy] = SP_REACT.useState(false);
    const [notice, say] = useNotice();
    const [cachyos, setCachyos] = SP_REACT.useState(null);
    const [fsr4Choice, setFsr4Choice] = SP_REACT.useState("");
    const [fsr4Indicator, setFsr4Indicator] = SP_REACT.useState(false);
    const [liteRunning, setLiteRunning] = SP_REACT.useState(false);
    const [liteProgress, setLiteProgress] = SP_REACT.useState(null);
    const liteBoxVisible = liteRunning || Boolean(liteProgress?.active);
    // Proton-CachyOS Latest is installed but Steam doesn't list it yet: it needs a restart.
    const protonNeedsRestart = !!fsr4Choice && !!cachyos?.pending && !!cachyos.latest_tool_name && !onLatestProton(cachyos);
    // The game's Proton can't run the choice (an old copy, or another Proton picked in Steam).
    const protonOutdated = !!fsr4Choice && cachyos?.status === "success" && !protonNeedsRestart && !protonRunsChoice(cachyos, fsr4Choice);
    const refreshLiteProgress = async () => {
        try {
            setLiteProgress(await getProtonLiteProgress());
        }
        catch (e) {
            await logError(`SteamGameCombinedSection -> lite progress: ${String(e)}`);
        }
    };
    // The first read finds an install still running when the panel comes back.
    SP_REACT.useEffect(() => {
        void refreshLiteProgress();
    }, []);
    SP_REACT.useEffect(() => {
        if (!liteBoxVisible)
            return () => { };
        void refreshLiteProgress();
        const id = setInterval(() => void refreshLiteProgress(), 1000);
        return () => clearInterval(id);
    }, [liteBoxVisible]);
    const [lsfg, setLsfg] = SP_REACT.useState(null);
    const [lsfgFps, setLsfgFps] = SP_REACT.useState(LSFG_FPS_MIN);
    const lsfgSaveTimer = SP_REACT.useRef(null);
    const [makoUpdate, setMakoUpdate] = SP_REACT.useState(null);
    // The game picked last: an answer for an earlier pick that arrives late is dropped.
    const pickedGame = SP_REACT.useRef(appid);
    SP_REACT.useEffect(() => () => clearTimeout(lsfgSaveTimer.current), []);
    // On only while the backend has the game's profile and ~/.jedi-lsfg is in its launch options.
    const loadLsfg = async (id) => {
        try {
            const [r, current] = await Promise.all([getLsfgStatus(id), getLaunchOptions(parseInt(id, 10)).catch(() => "")]);
            if (pickedGame.current !== id)
                return;
            if (r.status !== "success") {
                await logError(`SteamGameCombinedSection -> lsfg status: ${r.message}`);
                return;
            }
            setLsfg({ ...r, enabled: r.enabled && hasLsfgWrapper(current) });
            setLsfgFps(r.target_fps);
            // GitHub answers are cached for 10 minutes, so picking games doesn't ask it each time.
            if (r.renderer_installed)
                void getMakoUpdateStatus(false).then((u) => setMakoUpdate(u?.update_available ? u : null)).catch(() => { });
        }
        catch (e) {
            await logError(`SteamGameCombinedSection -> lsfg: ${String(e)}`);
        }
    };
    const handleLsfgToggle = async (enabled) => {
        if (!appid)
            return;
        const id = parseInt(appid, 10);
        try {
            setBusy(true);
            const current = await getLaunchOptions(id);
            if (!enabled) {
                SteamClient.Apps.SetAppLaunchOptions(id, withLsfgWrapper(current, false));
                setLsfg({ ...lsfg, enabled: false });
                const r = await disableLsfg(appid);
                if (r.status === "success")
                    say.ok("MAKO off.");
                else
                    say.fail(r.message || "Could not turn MAKO off.");
                return;
            }
            if (!lsfg?.renderer_installed)
                say.progress("Installing MAKO Renderer…");
            const nonSteam = !!games.find((g) => g.appid === appid)?.non_steam;
            const r = await enableLsfg(appid, lsfgFps, nonSteam);
            if (r.status !== "success") {
                say.fail(r.message || "Could not turn MAKO on.");
                return;
            }
            SteamClient.Apps.SetAppLaunchOptions(id, withLsfgWrapper(current, true));
            setLsfg({ ...lsfg, renderer_installed: true, enabled: true });
            setLsfgFps(r.target_fps);
            say.ok("MAKO on.");
        }
        catch (e) {
            say.fail(String(e));
            await logError(`SteamGameCombinedSection -> lsfg toggle: ${String(e)}`);
        }
        finally {
            setBusy(false);
        }
    };
    const handleMakoUpdate = async () => {
        try {
            setBusy(true);
            say.progress(`Updating MAKO Renderer to v${makoUpdate.latest_version}…`);
            const r = await updateMakoRenderer();
            if (r.status !== "success") {
                say.fail(r.message || "Could not update MAKO Renderer.");
                return;
            }
            setMakoUpdate(null);
            say.ok(`MAKO Renderer v${r.version} installed. Games started from now on use it.`);
        }
        catch (e) {
            say.fail(String(e));
            await logError(`SteamGameCombinedSection -> mako update: ${String(e)}`);
        }
        finally {
            setBusy(false);
        }
    };
    const handleLsfgFps = (value) => {
        setLsfgFps(value);
        clearTimeout(lsfgSaveTimer.current);
        const id = appid;
        lsfgSaveTimer.current = setTimeout(async () => {
            const r = await setLsfgTargetFps(id, value).catch((e) => ({ status: "error", message: String(e) }));
            if (r.status !== "success")
                say.fail(r.message || "Could not save the target FPS.");
        }, LSFG_SAVE_DEBOUNCE_MS);
    };
    const loadCachyos = async (id) => {
        try {
            let [r, current] = await Promise.all([getProtonStatus(id), getLaunchOptions(parseInt(id, 10)).catch(() => "")]);
            if (pickedGame.current !== id)
                return;
            const choice = fsr4ChoiceIn(current);
            // The toggles show first, so nothing below can hide them.
            setCachyos(r);
            setFsr4Choice(choice);
            setFsr4Indicator(hasLaunchEnv(current, FSR4_INDICATOR_ENV));
            // Proton-CachyOS has the DLL the Lite toggle used to inject, and only runs its Lite model when told to.
            if (hasInjectedLite(current)) {
                const dll = await fsr4Fallback(choice);
                current = await getLaunchOptions(parseInt(id, 10));
                if (hasInjectedLite(current))
                    SteamClient.Apps.SetAppLaunchOptions(parseInt(id, 10), withFsr4Choice(current, choice, dll));
            }
            // Waiting for a restart, or on a Proton that can't run the choice: on to Latest once Steam lists it.
            if (choice && r.latest_tool_name && !onLatestProton(r) && (r.pending || !protonRunsChoice(r, choice))) {
                const selected = await selectLatestProton(id, r);
                if (selected) {
                    await setProtonPending(id, false);
                    if (pickedGame.current === id) {
                        setCachyos({ ...selected, pending: false });
                        showProtonModal(selected, selected.tool_label, true);
                    }
                }
            }
        }
        catch (e) {
            await logError(`SteamGameCombinedSection -> cachyos: ${String(e)}`);
        }
    };
    // Proton-CachyOS Latest for the game: installed or updated only when the newest release is newer than the
    // copy, then set (or left waiting for a Steam restart, when Steam doesn't list it yet).
    const switchToLatestProton = async () => {
        const inst = await installProtonLatest();
        if (inst.status !== "success")
            throw new Error(inst.message || "Could not install Proton-CachyOS Latest.");
        let status = await getProtonStatus(appid);
        if (!onLatestProton(status))
            status = (await selectLatestProton(appid, status)) || status;
        const ready = onLatestProton(status);
        await setProtonPending(appid, !ready);
        status = { ...status, pending: !ready };
        setCachyos(status);
        const label = status.latest_proton || LATEST_TOOL_LABEL;
        const note = inst.message || (inst.updated ? `${label} updated to ${inst.release}.` : "");
        return { status, label, ready, note };
    };
    const applyFsr4Choice = async (choice, dll = "") => {
        const id = parseInt(appid, 10);
        let next = withFsr4Choice(await getLaunchOptions(id), choice, dll);
        // The watermark's toggle only shows with Proton FSR4 on, so turning it off takes the watermark along.
        if (!choice) {
            next = withLaunchEnv(next, FSR4_INDICATOR_ENV, false);
            setFsr4Indicator(false);
        }
        SteamClient.Apps.SetAppLaunchOptions(id, next);
        setFsr4Choice(choice);
    };
    // A choice: the game on Proton-CachyOS Latest and the FSR version and model in its launch options. Picking
    // another one later only changes the launch options, unless the Proton can't run it.
    // "": the variables go and the game's previous Proton comes back.
    const handleFsr4Choice = async (choice) => {
        if (!appid)
            return;
        try {
            setBusy(true);
            say.clear();
            if (!choice) {
                await applyFsr4Choice("");
                await setProtonPending(appid, false);
                if (isJediTool(cachyos?.tool_name) && typeof cachyos.previous_tool === "string") {
                    const previous = cachyos.previous_tool;
                    SteamClient.Apps.SpecifyCompatTool(parseInt(appid, 10), previous);
                    setCachyos({ ...cachyos, pending: false, supported: isCachyosTool(previous, ""), tool_name: previous, tool_label: previous || "Steam default" });
                }
                say.ok("Proton FSR4 off.");
                return;
            }
            const { label } = FSR4_CHOICES[choice];
            const dll = await fsr4Fallback(choice);
            if (fsr4Choice && (protonNeedsRestart || protonRunsChoice(cachyos, choice, dll))) {
                await applyFsr4Choice(choice, dll);
                say.ok(`${label} set. Restart the game.`);
                return;
            }
            setLiteRunning(true);
            const proton = await switchToLatestProton();
            await applyFsr4Choice(choice, dll);
            say.ok(proton.note || (proton.ready ? `${label} set.` : `${proton.label} installed. Restart Steam to finish.`));
            showProtonModal(proton.status, proton.label, proton.ready);
        }
        catch (e) {
            say.fail(String(e));
            await logError(`SteamGameCombinedSection -> fsr4: ${String(e)}`);
        }
        finally {
            await refreshLiteProgress();
            setLiteRunning(false);
            setBusy(false);
        }
    };
    const handleFsrIndicatorToggle = async (enabled) => {
        if (!appid)
            return;
        try {
            const current = await getLaunchOptions(parseInt(appid, 10));
            SteamClient.Apps.SetAppLaunchOptions(parseInt(appid, 10), withLaunchEnv(current, FSR4_INDICATOR_ENV, enabled));
            setFsr4Indicator(enabled);
            say.ok(`FSR watermark ${enabled ? "on" : "off"}. Restart the game.`);
        }
        catch (e) {
            say.fail(String(e));
            await logError(`SteamGameCombinedSection -> ${FSR4_INDICATOR_ENV}: ${String(e)}`);
        }
    };
    const loadStatus = async (id) => {
        try {
            const r = await getCombinedGameStatus(id);
            if (pickedGame.current === id)
                setStatus(r);
        }
        catch (e) {
            await logError(`SteamGameCombinedSection -> status: ${String(e)}`);
        }
    };
    const pickGame = (id) => {
        pickedGame.current = id;
        setAppid(id);
        say.clear();
        // Nothing from the previous game stays on screen while this one loads.
        setStatus(null);
        setCachyos(null);
        setLsfg(null);
        setFsr4Choice("");
        setFsr4Indicator(false);
        void loadStatus(id);
        void loadCachyos(id);
        void loadLsfg(id);
    };
    // The panel stays mounted with the menu closed, so the list is read again whenever the dropdown opens.
    const refreshGames = async () => {
        try {
            const r = await listInstalledGames();
            if (r.status === "success")
                setGames((current) => (JSON.stringify(current) === JSON.stringify(r.games || []) ? current : r.games || []));
        }
        catch (e) {
            await logError(`SteamGameCombinedSection -> list: ${String(e)}`);
        }
    };
    SP_REACT.useEffect(() => {
        void refreshGames();
    }, []);
    const handlePatchAll = async () => {
        if (!appid) {
            say.fail("Select a game first.");
            return;
        }
        try {
            setBusy(true);
            say.progress("Patching… this can take a while.");
            const current = await getLaunchOptions(parseInt(appid, 10));
            const r = await patchAllGame(appid, fsr4Variant, addon, current);
            if (r.status === "success") {
                if (r.launch_options && fsr4Choice)
                    r.launch_options = withFsr4Choice(r.launch_options, fsr4Choice, fsr4DllIn(current));
                if (r.launch_options && fsr4Indicator)
                    r.launch_options = withLaunchEnv(r.launch_options, FSR4_INDICATOR_ENV, true);
                if (r.launch_options)
                    setLaunchOptionsKeepingLsfg(parseInt(appid, 10), r.launch_options, current);
                say.done(`${r.message || "Done"}${r.launch_options ? "\nLaunch options set." : ""}`);
                onEnginesChanged?.();
            }
            else {
                say.fail(r.message || "Failed");
            }
            await loadStatus(appid);
        }
        catch (e) {
            say.fail(String(e));
            await logError(`SteamGameCombinedSection -> patchAll: ${String(e)}`);
        }
        finally {
            setBusy(false);
        }
    };
    const handleRemoveAll = async () => {
        if (!appid) {
            say.fail("Select a game first.");
            return;
        }
        try {
            setBusy(true);
            say.progress("Removing both mods…");
            const current = await getLaunchOptions(parseInt(appid, 10));
            const r = await unpatchAllGame(appid, current);
            if (r.status === "success") {
                setLaunchOptionsKeepingLsfg(parseInt(appid, 10), r.launch_options || "", current);
                say.done(`${r.message || "Removed"}\nLaunch options ${r.launch_options ? "restored" : "cleared"}.`);
            }
            else {
                say.fail(r.message || "Failed");
            }
            await loadStatus(appid);
        }
        catch (e) {
            say.fail(String(e));
            await logError(`SteamGameCombinedSection -> removeAll: ${String(e)}`);
        }
        finally {
            setBusy(false);
        }
    };
    return (window.SP_REACT.createElement(window.SP_REACT.Fragment, null, window.SP_REACT.createElement(DFL.PanelSection, { title: "Game — Patch All" },
        window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement(DFL.DropdownItem, { rgOptions: games.map((g) => ({ data: g.appid, label: window.SP_REACT.createElement(GameLabel, { game: g }) })), selectedOption: appid, onMenuOpened: () => void refreshGames(), onChange: (o) => pickGame(o.data), strDefaultLabel: "Select a game..." })),
        // The game's Patch All status first: what is on before any of the options below.
        status && appid && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement("div", { style: { fontSize: "0.85em", padding: "8px", backgroundColor: "rgba(255,255,255,0.05)", borderRadius: "4px" } },
                window.SP_REACT.createElement("div", null,
                    "Frame Generation: ",
                    window.SP_REACT.createElement("span", { style: { color: status.optiscaler_patched ? COLORS.ok : undefined } }, status.optiscaler_patched ? (advanced && status.optiscaler_slot ? `On · ${status.optiscaler_slot}` : "On") : "Off")),
                status.optiscaler_patched && status.optiscaler_variant_label && (window.SP_REACT.createElement("div", null,
                    "Upscaler: ",
                    status.optiscaler_variant_label)),
                window.SP_REACT.createElement("div", null,
                    "ReShade: ",
                    window.SP_REACT.createElement("span", { style: { color: status.reshade_present ? COLORS.ok : undefined } }, status.reshade_present ? (advanced && status.reshade_slot ? `On · ${status.reshade_slot}` : "On") : "Off")),
                status.helixsr && window.SP_REACT.createElement(HelixSRGameStatus, { info: status.helixsr })))),
        appid && lsfg && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement(DFL.ToggleField, { label: "MAKO", description: "MAKO FG frame generation.", checked: lsfg.enabled, disabled: busy, onChange: (v) => void handleLsfgToggle(v) }))),
        appid && lsfg?.enabled && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement(DFL.SliderField, { label: `Target FPS · ${lsfgFps}`, value: lsfgFps, min: LSFG_FPS_MIN, max: LSFG_FPS_MAX, step: 1, notchCount: LSFG_FPS_NOTCHES.length, notchLabels: LSFG_FPS_NOTCHES, notchTicksVisible: true, showValue: false, onChange: handleLsfgFps }))),
        appid && lsfg && makoUpdate && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", description: makoUpdate.installed_version ? `v${makoUpdate.installed_version} installed.` : undefined, disabled: busy, onClick: () => void handleMakoUpdate() }, `Update MAKO Renderer to v${makoUpdate.latest_version}`))),
        appid && (window.SP_REACT.createElement(window.SP_REACT.Fragment, null,
            // It brings its own Proton, so it shows for every game.
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.ToggleField, { label: "Proton FSR4", description: "FSR 3.1 games run FSR 4, without OptiScaler. Downloads the latest Proton-CachyOS.", checked: !!fsr4Choice, disabled: busy || !cachyos, onChange: (v) => void handleFsr4Choice(v ? DEFAULT_FSR4_CHOICE : "") })),
            fsr4Choice && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.DropdownItem, { label: "FSR version", rgOptions: FSR4_CHOICE_OPTIONS, selectedOption: fsr4Choice, disabled: busy, onChange: (o) => void handleFsr4Choice(o.data) }))),
            liteBoxVisible && window.SP_REACT.createElement(TerminalBox, { progress: liteProgress }),
            protonNeedsRestart && window.SP_REACT.createElement(RestartSteamRows, { busy: busy }),
            protonOutdated && !busy && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", description: `The game's Proton can't run ${FSR4_CHOICES[fsr4Choice].label}.`, onClick: () => void handleFsr4Choice(fsr4Choice) }, `Switch to ${LATEST_TOOL_LABEL}`))),
            // Left on without Proton FSR4 (set by an older version), it still shows, so it can be turned off.
            (fsr4Choice || fsr4Indicator) && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.ToggleField, { label: "Show active FSR in game", description: "Proton-CachyOS watermark that shows the active FSR upscaler.", checked: fsr4Indicator, disabled: busy, onChange: (v) => void handleFsrIndicatorToggle(v) }))),
            window.SP_REACT.createElement(HelixSRPanel, null),
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement("div", { className: "jedi-cta" },
                    window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: handlePatchAll, disabled: busy }, busy ? "Working…" : "Patch All (FrameGen + ReShade)"))),
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement("div", { className: "jedi-cta-danger" },
                    window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: handleRemoveAll, disabled: busy }, "Remove All"))))),
        window.SP_REACT.createElement(NoticeRow, { notice: notice }),
        window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement("div", { style: { fontSize: "0.8em", color: COLORS.ok } }, "In-game: press HOME for the ReShade overlay or INSERT for OptiScaler."))),
        advancedToggle,
        advanced && advancedSections));
}
// A toggle's Proton is installed but Steam lists new Protons only after a restart.
function RestartSteamRows({ busy }) {
    return (window.SP_REACT.createElement(window.SP_REACT.Fragment, null,
        window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement("div", { style: { fontSize: "0.82em", color: COLORS.warn } }, "Restart Steam to finish.")),
        window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: () => SteamClient.User.StartRestart(false), disabled: busy }, "Restart Steam"))));
}

// src/ShaderSelectionModal.tsx

const getAvailableShaders = callable("get_available_shaders");
const ShaderSelectionModal = ({ onConfirm, onCancel, addonEnabled, autoHdrEnabled, closeModal, mode = 'install', initialSelectedShaders = [] }) => {
    const [shaderPackages, setShaderPackages] = SP_REACT.useState([]);
    const [selectedShaders, setSelectedShaders] = SP_REACT.useState(new Set());
    const [selectAll, setSelectAll] = SP_REACT.useState(true);
    const [loading, setLoading] = SP_REACT.useState(true);
    const [error, setError] = SP_REACT.useState('');
    SP_REACT.useEffect(() => {
        loadAvailableShaders();
    }, []);
    SP_REACT.useEffect(() => {
        // Initialize with saved preferences if provided
        if (initialSelectedShaders.length > 0 && shaderPackages.length > 0) {
            const initialSet = new Set(initialSelectedShaders);
            setSelectedShaders(initialSet);
            setSelectAll(initialSelectedShaders.length === shaderPackages.length);
        }
    }, [initialSelectedShaders, shaderPackages]);
    const loadAvailableShaders = async () => {
        try {
            setLoading(true);
            setError('');
            const response = await getAvailableShaders();
            if (response.status === "success" && response.shaders) {
                setShaderPackages(response.shaders);
                // Initialize based on mode and initial selections
                if (initialSelectedShaders.length > 0) {
                    const initialSet = new Set(initialSelectedShaders);
                    setSelectedShaders(initialSet);
                    setSelectAll(initialSelectedShaders.length === response.shaders.length);
                }
                else {
                    // Default behavior: select all shaders
                    const allShaderIds = new Set(response.shaders.map(shader => shader.id));
                    setSelectedShaders(allShaderIds);
                    setSelectAll(true);
                }
            }
            else {
                setError(response.message || 'Failed to load shader packages');
            }
        }
        catch (err) {
            const errorMsg = err instanceof Error ? err.message : String(err);
            setError(`Error loading shaders: ${errorMsg}`);
            await logError(`ShaderSelectionModal -> loadAvailableShaders: ${errorMsg}`);
        }
        finally {
            setLoading(false);
        }
    };
    const handleShaderToggle = (shaderId, enabled) => {
        const newSelectedShaders = new Set(selectedShaders);
        if (enabled) {
            newSelectedShaders.add(shaderId);
        }
        else {
            newSelectedShaders.delete(shaderId);
        }
        setSelectedShaders(newSelectedShaders);
        // Update select all state
        setSelectAll(newSelectedShaders.size === shaderPackages.length);
    };
    const handleSelectAllToggle = (enabled) => {
        if (enabled) {
            // Select all shaders
            const allShaderIds = new Set(shaderPackages.map(shader => shader.id));
            setSelectedShaders(allShaderIds);
        }
        else {
            // Deselect all shaders
            setSelectedShaders(new Set());
        }
        setSelectAll(enabled);
    };
    const handleConfirm = () => {
        const selectedShaderIds = Array.from(selectedShaders);
        onConfirm(selectedShaderIds);
        if (closeModal)
            closeModal();
    };
    const handleCancel = () => {
        onCancel();
        if (closeModal)
            closeModal();
    };
    const calculateTotalSize = () => {
        let totalSize = 0;
        shaderPackages.forEach(shader => {
            if (selectedShaders.has(shader.id)) {
                // Parse size from string like "15.2MB" to number
                const sizeMatch = shader.size_mb.match(/(\d+\.?\d*)/);
                if (sizeMatch) {
                    totalSize += parseFloat(sizeMatch[1]);
                }
            }
        });
        return totalSize.toFixed(1);
    };
    const getModalTitle = () => {
        return mode === 'manage' ? 'Manage Shader Preferences' : 'Select Shader Packages';
    };
    const getConfirmButtonText = () => {
        return mode === 'manage' ? 'Save Preferences' : 'Install';
    };
    const getInstallSummary = () => {
        const selectedCount = selectedShaders.size;
        const totalCount = shaderPackages.length;
        if (mode === 'manage') {
            return `Shader Packages: ${selectedCount}/${totalCount} selected\nThese preferences will be used for future installations.`;
        }
        let summary = "Installing ReShade";
        if (addonEnabled) {
            summary += " with Addon Support";
        }
        if (autoHdrEnabled) {
            summary += " + AutoHDR";
        }
        summary += `\n\nShader Packages: ${selectedCount}/${totalCount} selected`;
        if (selectedCount > 0) {
            summary += ` (~${calculateTotalSize()}MB)`;
        }
        return summary;
    };
    const getDescription = () => {
        const isManageMode = mode === 'manage';
        return (window.SP_REACT.createElement("div", { style: {
                textAlign: 'left',
                maxHeight: '60vh',
                overflowY: 'auto',
                fontSize: '0.9em',
                lineHeight: '1.3',
                paddingRight: '8px'
            } }, loading ? (window.SP_REACT.createElement("div", { style: { padding: '20px', textAlign: 'center' } }, "Loading shader packages...")) : error ? (window.SP_REACT.createElement("div", { style: {
                padding: '12px',
                backgroundColor: COLORS.error,
                borderRadius: '4px',
                color: 'white',
                marginBottom: '12px',
                fontSize: '0.85em'
            } }, error)) : (window.SP_REACT.createElement(window.SP_REACT.Fragment, null,
            window.SP_REACT.createElement("div", { style: { marginBottom: '12px', fontSize: '0.85em', opacity: 0.8 } }, isManageMode
                ? "The packages future installs use."
                : "Choose which shader packages to install. You can add more later."),
            window.SP_REACT.createElement("div", { style: {
                    marginBottom: '12px',
                    padding: '8px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '4px',
                    backgroundColor: 'rgba(255,255,255,0.05)'
                } },
                window.SP_REACT.createElement("div", { style: {
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        maxWidth: '100%'
                    } },
                    window.SP_REACT.createElement("div", { style: {
                            flex: '1',
                            marginRight: '12px',
                            fontSize: '0.9em',
                            fontWeight: 'bold'
                        } },
                        "Select All (",
                        shaderPackages.length,
                        " packages)"),
                    window.SP_REACT.createElement("div", { style: {
                            flexShrink: 0,
                            width: '65px',
                            height: '35px',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            overflow: 'hidden',
                            position: 'relative'
                        } },
                        window.SP_REACT.createElement("div", { style: {
                                maxWidth: '60px',
                                maxHeight: '32px',
                                overflow: 'hidden'
                            } },
                            window.SP_REACT.createElement(DFL.ToggleField, { checked: selectAll, onChange: handleSelectAllToggle }))))),
            shaderPackages.map((shader) => (window.SP_REACT.createElement("div", { key: shader.id, style: {
                    marginBottom: '8px',
                    padding: '8px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '4px',
                    backgroundColor: 'rgba(255,255,255,0.02)'
                } },
                window.SP_REACT.createElement("div", { style: {
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        maxWidth: '100%'
                    } },
                    window.SP_REACT.createElement("div", { style: {
                            flex: '1',
                            marginRight: '12px',
                            minWidth: 0
                        } },
                        window.SP_REACT.createElement("div", { style: {
                                fontWeight: 'bold',
                                fontSize: '0.85em',
                                marginBottom: '2px',
                                wordWrap: 'break-word',
                                overflow: 'hidden'
                            } }, shader.name),
                        window.SP_REACT.createElement("div", { style: {
                                fontSize: '0.75em',
                                opacity: 0.8,
                                marginBottom: '4px',
                                wordWrap: 'break-word',
                                lineHeight: '1.2',
                                overflow: 'hidden'
                            } }, shader.description),
                        window.SP_REACT.createElement("div", { style: {
                                fontSize: '0.7em',
                                opacity: 0.6,
                                fontStyle: 'italic'
                            } },
                            "Size: ",
                            shader.size_mb)),
                    window.SP_REACT.createElement("div", { style: {
                            flexShrink: 0,
                            width: '65px',
                            height: '35px',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            marginTop: '2px',
                            overflow: 'hidden',
                            position: 'relative'
                        } },
                        window.SP_REACT.createElement("div", { style: {
                                maxWidth: '60px',
                                maxHeight: '32px',
                                overflow: 'hidden'
                            } },
                            window.SP_REACT.createElement(DFL.ToggleField, { checked: selectedShaders.has(shader.id), onChange: (enabled) => handleShaderToggle(shader.id, enabled) }))))))),
            window.SP_REACT.createElement("div", { style: {
                    marginTop: '12px',
                    padding: '10px',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '4px',
                    fontSize: '0.8em',
                    border: '1px solid rgba(255,255,255,0.15)'
                } },
                window.SP_REACT.createElement("div", { style: { fontWeight: 'bold', marginBottom: '6px' } }, isManageMode ? 'Preferences Summary:' : 'Installation Summary:'),
                window.SP_REACT.createElement("div", { style: { whiteSpace: 'pre-line', lineHeight: '1.3' } }, getInstallSummary()))))));
    };
    return (window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: getModalTitle(), strDescription: getDescription(), strOKButtonText: loading ? "Loading..." : getConfirmButtonText(), strCancelButtonText: "Cancel", onOK: handleConfirm, onCancel: handleCancel, bOKDisabled: loading || error !== '' || selectedShaders.size === 0 }));
};

const runInstallReShade = callable("run_install_reshade");
const checkReShadePath = callable("check_reshade_path");
const getReShadeUpdateStatus = callable("get_reshade_update_status");
const detectSteamDeckModel = callable("detect_steam_deck_model");
const saveShaderPreferences = callable("save_shader_preferences");
const loadShaderPreferences = callable("load_shader_preferences");
const saveAutoHdrPreference = callable("save_autohdr_preference");
const loadAutoHdrPreference = callable("load_autohdr_preference");
const loadInstalledConfiguration = callable("load_installed_configuration");
const manageGameReShade = callable("manage_game_reshade");
const removeReShadeOnly = callable("remove_reshade_only");
const RESHADE_DLL_OPTIONS = [
    { data: "auto", label: "Automatic (Detect API)" },
    { data: "dxgi", label: "DXGI (DirectX 10/11/12)" },
    { data: "d3d9", label: "D3D9 (DirectX 9)" },
    { data: "d3d8", label: "D3D8 (DirectX 8)" },
    { data: "d3d11", label: "D3D11 (DirectX 11)" },
    { data: "ddraw", label: "DDraw (DirectDraw)" },
    { data: "dinput8", label: "DInput8 (DirectInput)" },
    { data: "opengl32", label: "OpenGL32 (OpenGL)" }
];
const getDllBase = (slot) => slot.replace(/\.dll$/i, "");
const getResolvedReShadeApi = (output, selectedApi) => {
    const match = (output || "").match(/Selected API:\s*([a-z0-9_]+)/i);
    if (match?.[1])
        return match[1].toLowerCase();
    return selectedApi === "auto" ? "dxgi" : selectedApi;
};
const buildSteamLaunchOptions = (reshadeApi, optiscalerSlot) => {
    const parts = ["d3dcompiler_47=n"];
    const seen = new Set();
    [reshadeApi, optiscalerSlot || ""].forEach((slot) => {
        const base = getDllBase(slot);
        if (base && !seen.has(base)) {
            parts.push(`${base}=n,b`);
            seen.add(base);
        }
    });
    return `WINEDLLOVERRIDES="${parts.join(";")}" SteamDeck=0 %command%`;
};
function ReShadeInstallerSection({ appid, addon, setAddon, engineCheck, onEnginesChanged }) {
    const [installing, setInstalling] = SP_REACT.useState(false);
    const [applyingToSteamGame, setApplyingToSteamGame] = SP_REACT.useState(false);
    const [removingFromGame, setRemovingFromGame] = SP_REACT.useState(false);
    const [notice, say] = useNotice();
    const [pathExists, setPathExists] = SP_REACT.useState(null);
    const [autoHdrEnabled, setAutoHdrEnabled] = SP_REACT.useState(false);
    const [selectedSteamGameApi, setSelectedSteamGameApi] = SP_REACT.useState("auto");
    const [currentVersionInfo, setCurrentVersionInfo] = SP_REACT.useState(null);
    const [updateStatus, setUpdateStatus] = SP_REACT.useState(null);
    const [installedConfig, setInstalledConfig] = SP_REACT.useState(null);
    const [configChanged, setConfigChanged] = SP_REACT.useState(false);
    const refreshLocalInstallState = async () => {
        try {
            const result = await checkReShadePath();
            setPathExists(result.exists);
            setCurrentVersionInfo(result.exists ? result.version_info || null : null);
            return result;
        }
        catch (e) {
            await logError(`refreshLocalInstallState: ${String(e)}`);
            return null;
        }
    };
    const refreshInstalledConfig = async (installExists = pathExists) => {
        try {
            if (installExists === false) {
                setInstalledConfig(null);
                return;
            }
            const result = await loadInstalledConfiguration();
            if (result.status === "success") {
                setInstalledConfig(result.config || null);
            }
            else {
                setInstalledConfig(null);
            }
        }
        catch (e) {
            setInstalledConfig(null);
            await logError(`Error loading installed configuration: ${String(e)}`);
        }
    };
    const refreshUpdateState = async (withAddon) => {
        try {
            const result = await getReShadeUpdateStatus(withAddon);
            setUpdateStatus(result);
        }
        catch (e) {
            setUpdateStatus({
                status: "error",
                message: String(e)
            });
            await logError(`Error loading update status: ${String(e)}`);
        }
    };
    const refreshPostInstallState = async (withAddon) => {
        const localState = await refreshLocalInstallState();
        await refreshInstalledConfig(localState?.exists ?? null);
        await refreshUpdateState(withAddon);
        onEnginesChanged?.();
    };
    SP_REACT.useEffect(() => {
        void refreshLocalInstallState();
    }, [engineCheck]);
    SP_REACT.useEffect(() => {
        const loadAutoHdrPref = async () => {
            try {
                const result = await loadAutoHdrPreference();
                if (result.status === "success") {
                    setAutoHdrEnabled(result.autohdr_enabled);
                }
            }
            catch (e) {
                await logError(`Error loading AutoHDR preference: ${String(e)}`);
            }
        };
        loadAutoHdrPref();
    }, []);
    SP_REACT.useEffect(() => {
        void refreshInstalledConfig();
    }, [pathExists]);
    SP_REACT.useEffect(() => {
        void refreshUpdateState(addon);
        // AutoHDR needs add-on support.
        if (!addon && autoHdrEnabled) {
            setAutoHdrEnabled(false);
            void saveAutoHdrPreference(false).catch(async (e) => {
                await logError(`Error saving AutoHDR preference: ${String(e)}`);
            });
        }
    }, [addon]);
    SP_REACT.useEffect(() => {
        if (!installedConfig || pathExists !== true) {
            setConfigChanged(false);
            return;
        }
        const currentConfig = {
            with_addon: addon,
            with_autohdr: autoHdrEnabled,
            selected_shaders: []
        };
        const checkConfigChange = async () => {
            try {
                const shaderPrefs = await loadShaderPreferences();
                if (shaderPrefs.status === "success" && shaderPrefs.selected_shaders) {
                    currentConfig.selected_shaders = shaderPrefs.selected_shaders;
                }
                const hasChanged = currentConfig.with_addon !== installedConfig.with_addon ||
                    currentConfig.with_autohdr !== installedConfig.with_autohdr ||
                    JSON.stringify(currentConfig.selected_shaders.sort()) !== JSON.stringify((installedConfig.selected_shaders || []).sort());
                setConfigChanged(hasChanged);
            }
            catch (e) {
                await logError(`Error checking config changes: ${String(e)}`);
            }
        };
        checkConfigChange();
    }, [addon, autoHdrEnabled, installedConfig, pathExists]);
    SP_REACT.useEffect(() => {
        say.clear();
    }, [appid]);
    const executeInstall = async (selectedShaders) => {
        try {
            setInstalling(true);
            say.clear();
            const result = await runInstallReShade(addon, autoHdrEnabled, selectedShaders);
            if (result.status === "success") {
                say.done("ReShade installed.");
                await refreshPostInstallState(addon);
                setConfigChanged(false);
            }
            else {
                say.fail(result.message || "Operation failed");
            }
        }
        catch (e) {
            say.fail(String(e));
            await logError(`Install error: ${String(e)}`);
        }
        finally {
            setInstalling(false);
        }
    };
    const handleInstallClick = async () => {
        try {
            const prefResult = await loadShaderPreferences();
            if (prefResult.status === "success" && prefResult.selected_shaders && prefResult.selected_shaders.length > 0) {
                await executeInstall(prefResult.selected_shaders);
                return;
            }
            const modalResult = DFL.showModal(window.SP_REACT.createElement(ShaderSelectionModal, { onConfirm: async (selectedShaders) => {
                    await executeInstall(selectedShaders);
                }, onCancel: () => {
                    // Modal closes through closeModal.
                }, addonEnabled: addon, autoHdrEnabled: autoHdrEnabled, closeModal: () => modalResult.Close() }));
        }
        catch (e) {
            say.fail(String(e));
            await logError(`Install error: ${String(e)}`);
        }
    };
    const handleApplyReShadeToSteamGame = async () => {
        if (!appid) {
            say.fail("Pick a game above first.");
            return;
        }
        if (!pathExists) {
            say.fail("Install ReShade first.");
            return;
        }
        try {
            setApplyingToSteamGame(true);
            say.progress("Applying ReShade…");
            const current = await getLaunchOptions(parseInt(appid, 10));
            const result = await manageGameReShade(appid, selectedSteamGameApi);
            if (result.status !== "success") {
                say.fail(result.message || result.output || "Failed to apply ReShade.");
                return;
            }
            const resolvedApi = getResolvedReShadeApi(result.output, selectedSteamGameApi);
            let optiscalerSlot = null;
            try {
                const combinedStatus = await getCombinedGameStatus(appid);
                if (combinedStatus.status === "success" && combinedStatus.optiscaler_patched) {
                    optiscalerSlot = combinedStatus.optiscaler_slot || null;
                }
            }
            catch (e) {
                await logError(`ReShadeInstallerSection -> getCombinedGameStatus: ${String(e)}`);
            }
            setLaunchOptionsKeepingLsfg(parseInt(appid, 10), buildSteamLaunchOptions(resolvedApi, optiscalerSlot), current);
            say.done(`ReShade applied (${resolvedApi.toUpperCase()}).\nLaunch options set.`);
        }
        catch (e) {
            say.fail(String(e));
            await logError(`ReShadeInstallerSection -> applyToSteamGame: ${String(e)}`);
        }
        finally {
            setApplyingToSteamGame(false);
        }
    };
    // Drops ReShade from the chosen game and keeps OptiScaler patched: the backend
    // reports the slot that stays behind so the overrides can be rebuilt for it.
    const handleRemoveOnlyReShade = async () => {
        if (!appid)
            return;
        try {
            setRemovingFromGame(true);
            say.progress("Removing ReShade…");
            const current = await getLaunchOptions(parseInt(appid, 10));
            const result = await removeReShadeOnly(appid, current);
            if (result.status !== "success") {
                say.fail(result.message || result.output || "Failed to remove ReShade.");
                return;
            }
            setLaunchOptionsKeepingLsfg(parseInt(appid, 10), result.launch_options || "", current);
            say.done(`${result.message || "ReShade removed."}\nLaunch options ${result.launch_options ? "updated" : "cleared"}.`);
        }
        catch (e) {
            say.fail(String(e));
            await logError(`ReShadeInstallerSection -> removeOnlyReShade: ${String(e)}`);
        }
        finally {
            setRemovingFromGame(false);
        }
    };
    const handleManageShaders = async () => {
        let currentPreferences = [];
        try {
            const loadResult = await loadShaderPreferences();
            if (loadResult.status === "success" && loadResult.selected_shaders) {
                currentPreferences = loadResult.selected_shaders;
            }
        }
        catch (e) {
            await logError(`Error loading preferences: ${String(e)}`);
        }
        const modalResult = DFL.showModal(window.SP_REACT.createElement(ShaderSelectionModal, { onConfirm: async (selectedShaders) => {
                try {
                    const result = await saveShaderPreferences(selectedShaders);
                    if (result.status === "success") {
                        say.done(`${selectedShaders.length} shader packages saved.`);
                    }
                    else {
                        say.fail(result.message || "Failed to save preferences");
                    }
                }
                catch (e) {
                    say.fail(String(e));
                    await logError(`Save preferences error: ${String(e)}`);
                }
            }, onCancel: () => {
                // Modal closes through closeModal.
            }, addonEnabled: addon, autoHdrEnabled: autoHdrEnabled, mode: "manage", initialSelectedShaders: currentPreferences, closeModal: () => modalResult.Close() }));
    };
    const handleAutoHdrToggle = async () => {
        if (!autoHdrEnabled) {
            const model = await detectSteamDeckModel().catch(() => null);
            const description = model?.is_oled ? "DirectX 10/11/12 games only." : "Made for OLED displays, may look wrong on this one. DirectX 10/11/12 games only.";
            DFL.showModal(window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: "Enable AutoHDR?", strDescription: description, strOKButtonText: "Enable AutoHDR", strCancelButtonText: "Cancel", onOK: async () => {
                    setAutoHdrEnabled(true);
                    try {
                        await saveAutoHdrPreference(true);
                    }
                    catch (e) {
                        await logError(`Error saving AutoHDR preference: ${String(e)}`);
                    }
                } }));
            return;
        }
        setAutoHdrEnabled(false);
        try {
            await saveAutoHdrPreference(false);
        }
        catch (e) {
            await logError(`Error saving AutoHDR preference: ${String(e)}`);
        }
    };
    const getInstallButtonText = () => {
        if (installing) {
            if (pathExists && configChanged)
                return "Reinstalling ReShade…";
            if (pathExists && updateStatus?.update_available)
                return "Updating ReShade…";
            return "Installing ReShade…";
        }
        if (pathExists && configChanged)
            return "Reinstall ReShade";
        if (pathExists && updateStatus?.update_available)
            return "Update ReShade";
        return "Install ReShade";
    };
    const shouldShowInstallButton = pathExists === false ||
        configChanged ||
        Boolean(pathExists && updateStatus?.update_available);
    return (window.SP_REACT.createElement(DFL.PanelSection, { title: "ReShade Management" },
        pathExists !== null && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement("div", { style: { color: pathExists ? COLORS.ok : COLORS.warn } }, pathExists ? (window.SP_REACT.createElement(window.SP_REACT.Fragment, null,
                "ReShade installed",
                currentVersionInfo && (window.SP_REACT.createElement("div", { style: { fontSize: "0.85em", color: COLORS.muted, marginTop: "4px" } },
                    currentVersionInfo.version,
                    currentVersionInfo.addon ? " · add-ons" : "",
                    updateStatus?.update_available && updateStatus.latest_version ? ` · ${updateStatus.latest_version} available` : "")))) : "ReShade not installed"))),
        pathExists === false && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: handleManageShaders }, "Select Packages to Install"))),
        window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement(DFL.ToggleField, { label: "ReShade add-ons", description: "Avoid in anti-cheat online games.", checked: addon, onChange: setAddon })),
        addon && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement(DFL.ToggleField, { label: "Include AutoHDR", description: "For OLED HDR (DX10/11/12).", checked: autoHdrEnabled, onChange: handleAutoHdrToggle }))),
        pathExists === true && appid && (window.SP_REACT.createElement(window.SP_REACT.Fragment, null,
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.DropdownItem, { rgOptions: RESHADE_DLL_OPTIONS, selectedOption: selectedSteamGameApi, onChange: (option) => {
                        setSelectedSteamGameApi(option.data);
                        say.clear();
                    }, strDefaultLabel: "Game ReShade API" })),
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: handleApplyReShadeToSteamGame, disabled: applyingToSteamGame || removingFromGame || !appid }, applyingToSteamGame ? "Applying…" : "Apply only ReShade")),
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: handleRemoveOnlyReShade, disabled: applyingToSteamGame || removingFromGame || !appid }, removingFromGame ? "Removing…" : "Remove only ReShade")))),
        pathExists === true && !appid && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement("div", { style: { fontSize: "0.85em", color: COLORS.ok } }, "Pick a game above to apply or remove it."))),
        shouldShowInstallButton && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: handleInstallClick, disabled: installing }, getInstallButtonText()))),
        window.SP_REACT.createElement(NoticeRow, { notice: notice })));
}

const getBatteryLimitStatus = callable("get_battery_limit_status");
const setBatteryLimit = callable("set_battery_limit");
const updateFlatpaks = callable("update_flatpaks");
const getFlatpakUpdateProgress = callable("get_flatpak_update_progress");
// The password only goes to sudo for that one change: it isn't kept anywhere.
function SudoPasswordModal({ onSubmit, closeModal }) {
    const [password, setPassword] = SP_REACT.useState("");
    return (window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: "Sudo password", strDescription: "Only root can change the charge limit. The password isn't saved.", strOKButtonText: "Apply", strCancelButtonText: "Cancel", bOKDisabled: !password, onOK: () => onSubmit(password), closeModal: closeModal },
        window.SP_REACT.createElement(DFL.TextField, { label: "Password", bIsPassword: true, focusOnMount: true, value: password, onChange: (e) => setPassword(e.target.value) })));
}
// Device settings that aren't about a game. The state always comes from the device, never from what was asked for.
function MiscellaneousSection() {
    const [battery, setBattery] = SP_REACT.useState(null);
    const [busy, setBusy] = SP_REACT.useState(false);
    const [notice, say] = useNotice();
    const refresh = async () => {
        try {
            setBattery(await getBatteryLimitStatus());
        }
        catch (e) {
            await logError(`MiscellaneousSection -> status: ${String(e)}`);
        }
    };
    const [flatpak, setFlatpak] = SP_REACT.useState(null);
    // True while this panel follows an update, so its end is told once.
    const flatpakRunning = SP_REACT.useRef(false);
    const refreshFlatpak = async () => {
        try {
            const job = await getFlatpakUpdateProgress();
            setFlatpak(job);
            if (flatpakRunning.current && !job.active && job.result)
                (job.result.status === "success" ? say.done : say.fail)(job.result.message);
            flatpakRunning.current = job.active;
        }
        catch (e) {
            await logError(`MiscellaneousSection -> flatpak progress: ${String(e)}`);
        }
    };
    const handleFlatpakUpdate = async () => {
        try {
            say.clear();
            await updateFlatpaks();
            flatpakRunning.current = true;
            await refreshFlatpak();
        }
        catch (e) {
            say.fail(String(e));
            await logError(`MiscellaneousSection -> flatpak update: ${String(e)}`);
        }
    };
    // The first read also finds an update still running from before the section was closed.
    SP_REACT.useEffect(() => {
        void refresh();
        void refreshFlatpak();
    }, []);
    SP_REACT.useEffect(() => {
        if (!flatpak?.active)
            return () => { };
        const id = setInterval(() => void refreshFlatpak(), 1000);
        return () => clearInterval(id);
    }, [flatpak?.active]);
    const apply = async (enabled, password = "") => {
        try {
            setBusy(true);
            say.clear();
            const r = await setBatteryLimit(enabled, password);
            if (r.status === "password_required")
                DFL.showModal(window.SP_REACT.createElement(SudoPasswordModal, { onSubmit: (typed) => void apply(enabled, typed) }));
            else if (r.status === "success")
                say.ok(enabled ? "Charging stops at 80%." : "The battery charges to 100%.");
            else
                say.fail(r.message || "Could not change the charge limit.");
        }
        catch {
            say.fail("Could not change the charge limit.");
            await logError("MiscellaneousSection -> charge limit failed");
        }
        finally {
            await refresh();
            setBusy(false);
        }
    };
    return (window.SP_REACT.createElement(DFL.PanelSection, { title: "Miscellaneous" },
        window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement(DFL.ToggleField, { label: "Limit battery to 80%", description: battery && !battery.supported ? "Not available: this device's driver has no charge limit." : "Stops charging at 80%. Asks for the sudo password.", checked: !!battery?.enabled, disabled: busy || !battery?.supported, onChange: (v) => void apply(v) })),
        window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", description: "Updates every Flatpak app in the background, without Desktop Mode.", onClick: () => void handleFlatpakUpdate(), disabled: !flatpak || flatpak.active }, flatpak?.active ? "Updating…" : "Update Discover apps")),
        flatpak?.active && window.SP_REACT.createElement(TerminalBox, { progress: flatpak }),
        window.SP_REACT.createElement(NoticeRow, { notice: notice })));
}

const getPluginUpdateStatus = callable("get_plugin_update_status");
const installPluginUpdate = callable("install_plugin_update");
// Plugin self-update: compares this plugin with its newest GitHub release; the backend writes the
// release over the plugin and Decky reloads it. (Decky's own install prompt didn't show from the Quick Access menu.)
// Survives the reload after an update, so the reloaded panel can say it worked.
const PLUGIN_UPDATED_KEY = "jedi-reframeshade4all-updated-to";
// The bullets of a release's notes, without their markdown.
const releaseNotePoints = (notes) => String(notes || "")
    .split(/\r?\n/)
    .filter((line) => /^\s*[-*]\s+/.test(line))
    .map((line) => line.replace(/^\s*[-*]\s+/, "").replace(/\*\*|`/g, ""));
function PluginUpdateSection({ advanced }) {
    const [info, setInfo] = SP_REACT.useState(null);
    const [checking, setChecking] = SP_REACT.useState(false);
    const [updating, setUpdating] = SP_REACT.useState(false);
    const [notice, say] = useNotice();
    const refresh = async (force = false) => {
        try {
            setChecking(true);
            const status = await getPluginUpdateStatus(force);
            setInfo(status);
            let updatedTo = null;
            try {
                updatedTo = localStorage.getItem(PLUGIN_UPDATED_KEY);
                if (updatedTo)
                    localStorage.removeItem(PLUGIN_UPDATED_KEY);
            }
            catch (e) { }
            if (updatedTo && updatedTo === status?.installed_version)
                say.done(`Updated to v${updatedTo}.`);
        }
        catch (e) {
            await logError(`PluginUpdateSection -> status: ${String(e)}`);
        }
        finally {
            setChecking(false);
        }
    };
    SP_REACT.useEffect(() => {
        void refresh();
    }, []);
    const handleUpdate = async () => {
        try {
            setUpdating(true);
            say.progress(`Downloading v${info.latest_version}…`);
            const r = await installPluginUpdate();
            if (r.status !== "success") {
                say.fail(`${r.message || "Update failed."}\n${info.url}`);
                return;
            }
            say.progress(`v${r.version} installed. Reloading…`);
            try {
                localStorage.setItem(PLUGIN_UPDATED_KEY, r.version);
            }
            catch (e) { }
            try {
                await window.DeckyBackend.call("loader/reload_plugin", r.plugin_name || manifest.name);
            }
            catch (e) {
                say.fail(`v${r.version} installed. Restart Decky to load it.`);
                await logError(`PluginUpdateSection -> reload: ${String(e)}`);
            }
        }
        catch (e) {
            say.fail(String(e));
            await logError(`PluginUpdateSection -> install: ${String(e)}`);
        }
        finally {
            setUpdating(false);
        }
    };
    // Up to date, this section only shows under Advanced controls.
    if (!advanced && !info?.update_available && !notice)
        return null;
    const statusLine = !info
        ? "Checking for updates…"
        : info.status !== "success"
            ? info.message || "Could not check for updates."
            : info.update_available
                ? `v${info.installed_version} installed — v${info.latest_version} available`
                : `v${info.installed_version || "?"} installed (latest)`;
    const size = info?.size ? ` (${Math.round(info.size / 1048576)} MB)` : "";
    const notePoints = info?.update_available ? releaseNotePoints(info.notes) : [];
    return (window.SP_REACT.createElement(DFL.PanelSection, { title: "Plugin Update" },
        window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement("div", { style: { fontSize: "0.85em", color: info?.update_available ? COLORS.warn : undefined } }, statusLine)),
        notePoints.length > 0 && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement("div", { style: { fontSize: "0.85em", color: COLORS.muted, wordBreak: "break-word" } }, notePoints.map((point, i) => (window.SP_REACT.createElement("div", { key: i, style: { marginTop: i ? "4px" : 0 } }, `• ${point}`)))))),
        info?.update_available && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: handleUpdate, disabled: updating }, updating ? "Updating…" : `Update to v${info.latest_version}${size}`))),
        advanced && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement(DFL.ButtonItem, { layout: "below", onClick: () => void refresh(true), disabled: checking || updating }, checking ? "Checking…" : "Check for updates"))),
        window.SP_REACT.createElement(NoticeRow, { notice: notice })));
}
function MainContent() {
    const [fgmodInfo, setFgmodInfo] = SP_REACT.useState(null);
    const [advanced, setAdvanced] = SP_REACT.useState(false);
    // Bumped after anything installs or removes an engine, so the Advanced sections read it again.
    const [engineCheck, setEngineCheck] = SP_REACT.useState(0);
    const onEnginesChanged = () => setEngineCheck((n) => n + 1);
    // ReShade add-ons, on by default: the toggle is in ReShade Management, and Patch All installs with this value too.
    const [addon, setAddon] = SP_REACT.useState(true);
    // One FSR4 runtime for every game, shared with the advanced OptiScaler controls.
    const fsr4Variant = DEFAULT_FSR4_VARIANT;
    // The game is also picked once at the top and reused by the advanced sections.
    const [selectedAppid, setSelectedAppid] = SP_REACT.useState("");
    // Only the Advanced section reads this. The panel stays mounted with the menu closed, so no polling.
    SP_REACT.useEffect(() => {
        if (!advanced)
            return;
        void safeAsyncOperation(async () => await checkFGModPath(), 'MainContent -> checkPath').then((result) => {
            if (result)
                setFgmodInfo(result);
        });
    }, [advanced]);
    return (window.SP_REACT.createElement("div", { className: "jedi-panel" },
        window.SP_REACT.createElement("style", null, panelCss()),
        window.SP_REACT.createElement(SteamGameCombinedSection, { fsr4Variant: fsr4Variant, appid: selectedAppid, setAppid: setSelectedAppid, addon: addon, advanced: advanced, onEnginesChanged: onEnginesChanged, advancedToggle: window.SP_REACT.createElement(DFL.PanelSection, null,
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.ToggleField, { label: "Advanced controls", description: "Per-engine apply, proxy DLL, shaders, battery limit, Discover updates.", checked: advanced, onChange: setAdvanced }))), advancedSections: window.SP_REACT.createElement(window.SP_REACT.Fragment, null,
                window.SP_REACT.createElement(OptiScalerControls, { fgmodInfo: fgmodInfo, fsr4Variant: fsr4Variant, appid: selectedAppid }),
                window.SP_REACT.createElement(ReShadeInstallerSection, { appid: selectedAppid, addon: addon, setAddon: setAddon, engineCheck: engineCheck, onEnginesChanged: onEnginesChanged }),
                window.SP_REACT.createElement(MiscellaneousSection, null)) }),
        window.SP_REACT.createElement(PluginUpdateSection, { advanced: advanced })));
}
var index = definePlugin(() => {
    void selectPendingProton().catch((e) => logError(`selectPendingProton: ${String(e)}`));
    return {
        name: PLUGIN_TITLE,
        titleView: window.SP_REACT.createElement("div", null, PLUGIN_TITLE),
        alwaysRender: true,
        content: window.SP_REACT.createElement(MainContent, null),
        icon: window.SP_REACT.createElement(MdOutlineAutoAwesomeMotion, null),
    };
});

export { index as default };
