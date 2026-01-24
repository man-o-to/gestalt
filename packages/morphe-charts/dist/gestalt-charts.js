(function (global, factory) {
    typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('react/jsx-runtime'), require('react'), require('recharts'), require('gestalt')) :
    typeof define === 'function' && define.amd ? define(['exports', 'react/jsx-runtime', 'react', 'recharts', 'gestalt'], factory) :
    (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global["gestalt-charts"] = {}, global.jsxRuntime, global.React, global.Recharts, global.gestalt));
})(this, (function (exports, jsxRuntime, react, recharts, gestalt) { 'use strict';

    const TOKEN_COLOR_WHITE_MOCHIMALIST_0 = 'var(--color-white-mochimalist-0)';
    const TOKEN_COLOR_TEXT_DEFAULT = 'var(--color-text-default)';
    const TOKEN_COLOR_TEXT_SUBTLE = 'var(--color-text-subtle)';
    const TOKEN_COLOR_ICON_INFO = 'var(--color-icon-info)';
    const TOKEN_COLOR_BORDER_CONTAINER = 'var(--color-border-container)';
    const TOKEN_FONT_SIZE_100 = 'var(--font-size-100)';
    const TOKEN_FONT_WEIGHT_NORMAL = 'var(--font-weight-normal)';
    const TOKEN_FONT_FAMILY_DEFAULT_LATIN = 'var(--font-family-default-latin)';
    const TOKEN_OPACITY_100 = 'var(--opacity-100)';

    function __rest(s, e) {
      var t = {};

      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];

      if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
        if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
      }
      return t;
    }

    class EscapedCSS {
        static factory(input) {
            return input instanceof EscapedCSS ? input : new EscapedCSS(String(input));
        }
        constructor(unsafeCSS) {
            // eslint-disable-next-line no-underscore-dangle
            this._private_safe_value = unsafeCSS
                .trim()
                .replace('>', '\u003E')
                .replace('<', '\u003C')
                .replace('&', '\u0026')
                .replace('"', '\u0022')
                .replace("'", '\u0027');
        }
        toString() {
            // eslint-disable-next-line no-underscore-dangle
            return this._private_safe_value;
        }
    }
    function InlineStyle(props) {
        const { css, unsafeCSS } = props, rest = __rest(props, ["css", "unsafeCSS"]);
        const content = String(css || '') || unsafeCSS || '';
        const hasContent = !!content;
        return hasContent ? (jsxRuntime.jsx("style", Object.assign({}, rest, { 
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML: { __html: String(EscapedCSS.factory(content)) } }))) : null;
    }

    function BarLabel(_a) {
        var { icon, size = 16, text, layout } = _a, props = __rest(_a, ["icon", "size", "text", "layout"]);
        const theme = gestalt.useExperimentalTheme();
        let dPath;
        let VRdPathVR;
        if (icon === 'ribbon') {
            dPath =
                'M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6m7.96 1.21a9 9 0 1 0-15.91 0L2.32 19.6a2.27 2.27 0 0 0 2.91 2.74l1.76-.6 1.07 1.3a2.26 2.26 0 0 0 3.92-.84l.01-.04.01.04a2.26 2.26 0 0 0 3.92.85l1.07-1.3 1.76.59a2.27 2.27 0 0 0 2.9-2.74zm-2.35 2.83.8 3.02-2.41-.8-1.47 1.77-.6-2.24q2.07-.46 3.68-1.75m-7.55 1.75-.6 2.24L8 18.25l-2.42.8.81-3.01a9 9 0 0 0 3.67 1.75M6 9a6 6 0 1 1 12 0A6 6 0 0 1 6 9';
            VRdPathVR =
                'M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10M9 9a3 3 0 1 1 6 0 3 3 0 0 1-6 0m10.48 5a9 9 0 1 0-14.97 0l-1.7 6.4a1.7 1.7 0 0 0 2.5 1.92l1.94-1.12 1.12 1.95a1.7 1.7 0 0 0 3.12-.42l.51-1.88.5 1.88a1.7 1.7 0 0 0 3.13.42l1.12-1.95 1.95 1.12a1.7 1.7 0 0 0 2.5-1.92zM5 9a7 7 0 1 1 14 0A7 7 0 0 1 5 9m14.08 11.24-3.06-1.77-1.77 3.06-.97-3.62c1.75-.25 3.34-1 4.61-2.1zm-9.33 1.3-1.77-3.07-3.06 1.77L6.1 15.8a9 9 0 0 0 4.6 2.1z';
        }
        const xVerticalPosText = props.x + props.width + (size === 16 ? 27 : 32);
        const yVerticalPosText = props.y + 5 + props.height / 2;
        const xHorizontalPosText = icon ? props.x + 4 + props.width / 2 : props.x + props.width / 2;
        const yHorizontalPosText = props.y - 10;
        const xVerticalPosIcon = props.x + props.width + (size === 16 ? 7 : 7);
        const yVerticalPosIcon = props.y - (size === 16 ? 7 : 12) + props.height / 2;
        const xHorizontalPosIcon = props.x + props.width / 2 - size;
        const yHorizontalPosIcon = props.y - (size === 16 ? 22 : 25);
        return (jsxRuntime.jsxs("g", { children: [jsxRuntime.jsx(InlineStyle, { unsafeCSS: ".VRbodySM {\n  font-family: var(--sema-font-family-body-sm);\n  font-size: var(--sema-font-size-body-sm);\n  font-weight: var(--sema-font-weight-body-sm-default);\n  letter-spacing: var(--sema-font-letterspacing-body-sm);\n  line-height: var(--sema-font-lineheight-body-sm);\n  text-decoration: var(--sema-font-textdecoration-body-sm-default);\n}\n\n.bodySM {\n  font-family: var(--font-family-default-latin);\n  font-size: var(--font-size-100);\n  font-weight: var(--font-weight-normal);\n}\n" }), jsxRuntime.jsx("text", { className: theme.MAIN ? 'VRbodySM' : 'bodySM', fill: TOKEN_COLOR_TEXT_DEFAULT, textAnchor: icon ? undefined : 'middle', x: layout === 'vertical' ? xHorizontalPosText : xVerticalPosText, y: layout === 'vertical' ? yHorizontalPosText : yVerticalPosText, children: text !== null && text !== void 0 ? text : props.value }), icon && (jsxRuntime.jsx("svg", { fill: TOKEN_COLOR_ICON_INFO, height: size, role: "img", viewBox: "0 0 24 24", width: size, x: layout === 'vertical' ? xHorizontalPosIcon : xVerticalPosIcon, y: layout === 'vertical' ? yHorizontalPosIcon : yVerticalPosIcon, children: jsxRuntime.jsx("path", { d: theme.MAIN ? VRdPathVR : dPath }) }))] }));
    }
    BarLabel.displayName = 'BarLabel';

    const TableContext = react.createContext({
        decal: 'default',
    });
    const { Provider } = TableContext;
    function ChartProvider({ children, decal }) {
        return jsxRuntime.jsx(Provider, { value: { decal }, children: children });
    }
    function useChartContext() {
        const { decal } = react.useContext(TableContext);
        return { decal };
    }

    function EmptyBox() {
        return jsxRuntime.jsx(gestalt.Box, {});
    }

    function Header({ title, readyToRender, description, onVisualPatternChange, helpButton, titleDisplay, toggleTabularDataModal, showTabularData, }) {
        const { accessibleViewText, defaultViewText, tabularData } = gestalt.useDefaultLabel('ChartGraph');
        const { decal: showVisualPattern } = useChartContext();
        return (jsxRuntime.jsx(gestalt.Box, { marginBottom: 5, width: "100%", children: jsxRuntime.jsxs(gestalt.Flex, { width: "100%", children: [jsxRuntime.jsx(gestalt.Flex.Item, { flex: "grow", children: titleDisplay === 'hidden' ? null : (jsxRuntime.jsxs(gestalt.Flex, { direction: "column", children: [jsxRuntime.jsxs(gestalt.Flex, { alignItems: "center", gap: 2, children: [jsxRuntime.jsx(gestalt.Heading, { color: readyToRender ? 'default' : 'inverse', size: "300", children: title }), helpButton || null] }), jsxRuntime.jsx(gestalt.Text, { color: readyToRender ? 'subtle' : 'inverse', size: "100", children: description })] })) }), jsxRuntime.jsx(gestalt.IconButton, { accessibilityLabel: "", bgColor: readyToRender ? undefined : 'transparent', icon: "table", iconColor: readyToRender ? 'darkGray' : 'white', name: "table", onClick: toggleTabularDataModal, selected: showTabularData, size: "xs", tooltip: { text: tabularData } }), showVisualPattern === 'disabled' ? null : (jsxRuntime.jsx(gestalt.IconButton, { accessibilityLabel: "", bgColor: readyToRender ? undefined : 'transparent', icon: "accessibility", 
                        // We need this hack to tick the eye while chart is not rendered and title/description is repositioning. This prevents from seeing title/description flick.
                        iconColor: readyToRender ? 'darkGray' : 'white', name: "accessibility", onClick: onVisualPatternChange, selected: showVisualPattern === 'visualPattern', size: "xs", tooltip: {
                            text: showVisualPattern === 'visualPattern' ? defaultViewText : accessibleViewText,
                        } }))] }) }));
    }

    var darkColorDesignTokens = {
    	"color-red-pushpin-0": "#fff7f7",
    	"color-red-pushpin-50": "#ffebeb",
    	"color-red-pushpin-100": "#ffe0e0",
    	"color-red-pushpin-200": "#fcbbbb",
    	"color-red-pushpin-300": "#f47171",
    	"color-red-pushpin-400": "#eb4242",
    	"color-red-pushpin-450": "#e60023",
    	"color-red-pushpin-500": "#cc0000",
    	"color-red-pushpin-600": "#b60000",
    	"color-red-pushpin-700": "#9b0000",
    	"color-red-pushpin-800": "#800000",
    	"color-red-pushpin-900": "#660000",
    	"color-pink-flaminglow-0": "#fff8fa",
    	"color-pink-flaminglow-50": "#ffebf1",
    	"color-pink-flaminglow-100": "#ffdfe9",
    	"color-pink-flaminglow-200": "#ffbed2",
    	"color-pink-flaminglow-300": "#fe8eb1",
    	"color-pink-flaminglow-400": "#f76593",
    	"color-pink-flaminglow-450": "#ee376a",
    	"color-pink-flaminglow-500": "#de2c62",
    	"color-pink-flaminglow-600": "#c31952",
    	"color-pink-flaminglow-700": "#a30c4a",
    	"color-pink-flaminglow-800": "#82053e",
    	"color-pink-flaminglow-900": "#630233",
    	"color-blue-periwinkle-0": "#f8f8fe",
    	"color-blue-periwinkle-50": "#ededfc",
    	"color-blue-periwinkle-100": "#e2e2fa",
    	"color-blue-periwinkle-200": "#c5c6f5",
    	"color-blue-periwinkle-300": "#a5a7ec",
    	"color-blue-periwinkle-400": "#9194e3",
    	"color-blue-periwinkle-450": "#7d80da",
    	"color-blue-periwinkle-500": "#7073c5",
    	"color-blue-periwinkle-600": "#5f62b0",
    	"color-blue-periwinkle-700": "#4e5095",
    	"color-blue-periwinkle-800": "#3e407a",
    	"color-blue-periwinkle-900": "#2e305e",
    	"color-teal-spabattical-0": "#f7fdfc",
    	"color-teal-spabattical-50": "#e6faf5",
    	"color-teal-spabattical-100": "#ccf6ee",
    	"color-teal-spabattical-200": "#75e4d5",
    	"color-teal-spabattical-300": "#48d5c6",
    	"color-teal-spabattical-400": "#26c0b4",
    	"color-teal-spabattical-450": "#009990",
    	"color-teal-spabattical-500": "#00857c",
    	"color-teal-spabattical-600": "#006b6c",
    	"color-teal-spabattical-700": "#005c62",
    	"color-teal-spabattical-800": "#005062",
    	"color-teal-spabattical-900": "#003440",
    	"color-green-matchacado-0": "#f6fdf5",
    	"color-green-matchacado-50": "#e3fae1",
    	"color-green-matchacado-100": "#c3f9c2",
    	"color-green-matchacado-200": "#a4f9ac",
    	"color-green-matchacado-300": "#6bec8c",
    	"color-green-matchacado-400": "#39d377",
    	"color-green-matchacado-450": "#1dad65",
    	"color-green-matchacado-500": "#008753",
    	"color-green-matchacado-600": "#005f3e",
    	"color-green-matchacado-700": "#00422c",
    	"color-green-matchacado-800": "#003020",
    	"color-green-matchacado-900": "#00261a",
    	"color-purple-mysticool-0": "#f8f7ff",
    	"color-purple-mysticool-50": "#f0edff",
    	"color-purple-mysticool-100": "#e9e4ff",
    	"color-purple-mysticool-200": "#d5c7ff",
    	"color-purple-mysticool-300": "#b190ff",
    	"color-purple-mysticool-400": "#9e68ff",
    	"color-purple-mysticool-450": "#8a39fa",
    	"color-purple-mysticool-500": "#812ae7",
    	"color-purple-mysticool-600": "#6b16ca",
    	"color-purple-mysticool-700": "#550aa9",
    	"color-purple-mysticool-800": "#400387",
    	"color-purple-mysticool-900": "#2c0066",
    	"color-orange-tigerflame-0": "#fff9f6",
    	"color-orange-tigerflame-50": "#ffeddb",
    	"color-orange-tigerflame-100": "#ffe0c2",
    	"color-orange-tigerflame-200": "#ffc388",
    	"color-orange-tigerflame-300": "#ffa350",
    	"color-orange-tigerflame-400": "#ff7e27",
    	"color-orange-tigerflame-450": "#fe5a1d",
    	"color-orange-tigerflame-500": "#e04f19",
    	"color-orange-tigerflame-600": "#c24515",
    	"color-orange-tigerflame-700": "#a33b11",
    	"color-orange-tigerflame-800": "#85300e",
    	"color-orange-tigerflame-900": "#66240a",
    	"color-yellow-caramellow-0": "#fffedb",
    	"color-yellow-caramellow-50": "#fffebb",
    	"color-yellow-caramellow-100": "#fffd92",
    	"color-yellow-caramellow-200": "#fae600",
    	"color-yellow-caramellow-300": "#fdc900",
    	"color-yellow-caramellow-400": "#e18d00",
    	"color-yellow-caramellow-450": "#d86800",
    	"color-yellow-caramellow-500": "#bd5b00",
    	"color-yellow-caramellow-600": "#aa4900",
    	"color-yellow-caramellow-700": "#943a00",
    	"color-yellow-caramellow-800": "#7c2d00",
    	"color-yellow-caramellow-900": "#662400",
    	"color-white-mochimalist-0": "#ffffff",
    	"color-gray-roboflow-50": "#f9f9f9",
    	"color-gray-roboflow-100": "#f1f1f1",
    	"color-gray-roboflow-200": "#e9e9e9",
    	"color-gray-roboflow-300": "#cdcdcd",
    	"color-gray-roboflow-400": "#a5a5a5",
    	"color-gray-roboflow-500": "#767676",
    	"color-gray-roboflow-550": "#5f5f5f",
    	"color-gray-roboflow-600": "#4a4a4a",
    	"color-gray-roboflow-700": "#2b2b2b",
    	"color-gray-roboflow-800": "#191919",
    	"color-black-cosmicore-900": "#111111",
    	"color-transparent": "rgba(0, 0, 0, 0)",
    	"color-text-default": "#ffffff",
    	"color-text-subtle": "#a5a5a5",
    	"color-text-success": "#39d377",
    	"color-text-disabled": "#4a4a4a",
    	"color-text-error": "#f47171",
    	"color-text-warning": "#e18d00",
    	"color-text-inverse": "#111111",
    	"color-text-dark": "#111111",
    	"color-text-light": "#ffffff",
    	"color-text-shopping": "#a5a7ec",
    	"color-text-link": "#9194e3",
    	"color-text-formfield-default": "#efefef",
    	"color-text-formfield-disabled": "#ababab",
    	"color-text-formfield-placeholder": "#ababab",
    	"color-icon-default": "#ffffff",
    	"color-icon-subtle": "#a5a5a5",
    	"color-icon-subtle-accent": "#cdcdcd",
    	"color-icon-success": "#39d377",
    	"color-icon-disabled": "#4a4a4a",
    	"color-icon-error": "#f47171",
    	"color-icon-warning": "#e18d00",
    	"color-icon-info": "#a5a7ec",
    	"color-icon-recommendation": "#b190ff",
    	"color-icon-inverse": "#111111",
    	"color-icon-shopping": "#a5a7ec",
    	"color-icon-brand-primary": "#fe5a1d",
    	"color-icon-light": "#ffffff",
    	"color-icon-dark": "#111111",
    	"color-icon-avatar-default": "#efefef",
    	"color-background-default": "#111111",
    	"color-background-info-base": "#a5a7ec",
    	"color-background-info-weak": "#3e407a",
    	"color-background-info-strong": "#c5c6f5",
    	"color-background-error-base": "#f47171",
    	"color-background-error-weak": "#660000",
    	"color-background-warning-base": "#fdc900",
    	"color-background-warning-weak": "#7c2d00",
    	"color-background-success-base": "#6bec8c",
    	"color-background-success-weak": "#00422c",
    	"color-background-recommendation-base": "#b190ff",
    	"color-background-recommendation-weak": "#550aa9",
    	"color-background-neutral": "#cdcdcd",
    	"color-background-shopping": "#a5a7ec",
    	"color-background-primary-base": "#fe5a1d",
    	"color-background-primary-strong": "#c24515",
    	"color-background-primary-weak": "#ffa350",
    	"color-background-secondary-base": "#767676",
    	"color-background-secondary-strong": "#a5a5a5",
    	"color-background-secondary-weak": "#cdcdcd",
    	"color-background-tertiary-base": "#cdcdcd",
    	"color-background-tertiary-strong": "#2b2b2b",
    	"color-background-tertiary-weak": "#cdcdcd",
    	"color-background-selected-base": "#e9e9e9",
    	"color-background-selected-strong": "#2b2b2b",
    	"color-background-selected-weak": "#a5a5a5",
    	"color-background-inverse-base": "#f9f9f9",
    	"color-background-inverse-strong": "#e9e9e9",
    	"color-background-brand": "#fe5a1d",
    	"color-background-education": "#a5a7ec",
    	"color-background-wash-dark": "rgba(0, 0, 0, 0.8)",
    	"color-background-wash-light": "rgba(255, 255, 255, 0.9)",
    	"color-background-dark": "#111111",
    	"color-background-light": "#ffffff",
    	"color-background-elevation-accent": "#191919",
    	"color-background-elevation-floating": "#2b2b2b",
    	"color-background-elevation-raised": "#4a4a4a",
    	"color-background-avatar-placeholder": "#404040",
    	"color-background-avatar-wash": "rgba(250, 250, 250, 0.5)",
    	"color-background-badge-neutral-default": "#cdcdcd",
    	"color-background-badge-neutral-hover": "#cdcdcd",
    	"color-background-badge-info-default": "#a5a7ec",
    	"color-background-badge-info-hover": "#c5c6f5",
    	"color-background-badge-error-default": "#f47171",
    	"color-background-badge-error-hover": "#f47171",
    	"color-background-badge-warning-default": "#fdc900",
    	"color-background-badge-warning-hover": "#fdc900",
    	"color-background-badge-success-default": "#6bec8c",
    	"color-background-badge-success-hover": "#6bec8c",
    	"color-background-badge-recommendation-default": "#b190ff",
    	"color-background-badge-recommendation-hover": "#b190ff",
    	"color-background-badge-lightwash-default": "rgba(255, 255, 255, 0.9)",
    	"color-background-badge-lightwash-hover": "rgba(255, 255, 255, 0.9)",
    	"color-background-badge-darkwash-default": "rgba(0, 0, 0, 0.8)",
    	"color-background-badge-darkwash-hover": "rgba(0, 0, 0, 0.8)",
    	"color-background-box-default": "#111111",
    	"color-background-box-info-base": "#a5a7ec",
    	"color-background-box-info-weak": "#3e407a",
    	"color-background-box-error-base": "#f47171",
    	"color-background-box-error-weak": "#660000",
    	"color-background-box-warning-base": "#fdc900",
    	"color-background-box-warning-weak": "#7c2d00",
    	"color-background-box-success-base": "#6bec8c",
    	"color-background-box-success-weak": "#00422c",
    	"color-background-box-recommendation-base": "#b190ff",
    	"color-background-box-recommendation-weak": "#550aa9",
    	"color-background-box-shopping": "#a5a7ec",
    	"color-background-box-primary": "#fe5a1d",
    	"color-background-box-secondary": "#767676",
    	"color-background-box-tertiary": "#cdcdcd",
    	"color-background-box-selected": "#e9e9e9",
    	"color-background-box-inverse": "#f9f9f9",
    	"color-background-box-brand": "#fe5a1d",
    	"color-background-box-education": "#a5a7ec",
    	"color-background-box-elevation-accent": "#191919",
    	"color-background-box-elevation-floating": "#2b2b2b",
    	"color-background-box-elevation-raised": "#4a4a4a",
    	"color-background-box-lightwash": "#535353",
    	"color-background-box-darkwash": "#666666",
    	"color-background-box-transparentdarkgray": "rgba(255, 255, 255, 0.8)",
    	"color-background-box-dark": "#111111",
    	"color-background-box-light": "#ffffff",
    	"color-background-box-transparent": "rgba(0, 0, 0, 0)",
    	"color-background-button-primary-default": "#fe5a1d",
    	"color-background-button-primary-hover": "#c24515",
    	"color-background-button-primary-active": "#b8001b",
    	"color-background-button-secondary-default": "#4a4a4a",
    	"color-background-button-secondary-hover": "#535353",
    	"color-background-button-secondary-active": "#666666",
    	"color-background-button-tertiary-default": "rgba(0, 0, 0, 0)",
    	"color-background-button-tertiary-hover": "rgba(250, 250, 250, 0.5)",
    	"color-background-button-tertiary-active": "rgba(250, 250, 250, 0.6)",
    	"color-background-button-elevation-default": "rgba(0, 0, 0, 0)",
    	"color-background-button-elevation-hover": "rgba(250, 250, 250, 0.5)",
    	"color-background-button-elevation-active": "rgba(250, 250, 250, 0.6)",
    	"color-background-button-shopping-default": "#a5a7ec",
    	"color-background-button-shopping-hover": "#4a8ad4",
    	"color-background-button-shopping-active": "#4a85c9",
    	"color-background-button-white-default": "#030303",
    	"color-background-button-white-hover": "#121212",
    	"color-background-button-white-active": "#1f1f1f",
    	"color-background-button-dark-default": "#111111",
    	"color-background-button-dark-hover": "#000000",
    	"color-background-button-dark-active": "#000000",
    	"color-background-button-light-default": "#ffffff",
    	"color-background-button-light-hover": "#f8f7f2",
    	"color-background-button-light-active": "#f8f7f2",
    	"color-background-button-gray-default": "#cdcdcd",
    	"color-background-button-gray-hover": "#919191",
    	"color-background-button-gray-active": "#9b9b9b",
    	"color-background-button-semitransparentdefault-default": "rgba(51, 51, 51, 0.8)",
    	"color-background-button-semitransparentdefault-hover": "#121212",
    	"color-background-button-semitransparentdefault-active": "#1f1f1f",
    	"color-background-button-semitransparentwhite-default": "rgba(51, 51, 51, 0.8)",
    	"color-background-button-semitransparentwhite-hover": "#121212",
    	"color-background-button-semitransparentwhite-active": "#1f1f1f",
    	"color-background-button-semitransparentdark-default": "rgba(255, 255, 255, 0.8)",
    	"color-background-button-semitransparentdark-hover": "#f0f0f0",
    	"color-background-button-semitransparentdark-active": "#e0e0e0",
    	"color-background-button-transparentdarkbackground-default": "rgba(0, 0, 0, 0)",
    	"color-background-button-transparentdarkbackground-hover": "rgba(250, 250, 250, 0.5)",
    	"color-background-button-transparentdarkbackground-active": "rgba(250, 250, 250, 0.6)",
    	"color-background-button-disabled-default": "#2b2b2b",
    	"color-background-button-selected-default": "#e9e9e9",
    	"color-background-chartgraph-neutral": "#cdcdcd",
    	"color-background-combobox-item-default": "rgba(0, 0, 0, 0)",
    	"color-background-combobox-item-hover": "#404040",
    	"color-background-datepicker-container": "#212121",
    	"color-background-datepicker-range-default": "rgba(250, 250, 250, 0.5)",
    	"color-background-datepicker-range-hover": "rgba(250, 250, 250, 0.5)",
    	"color-background-datepicker-range-active": "rgba(250, 250, 250, 0.5)",
    	"color-background-datepicker-button-unselected-default": "#212121",
    	"color-background-datepicker-button-unselected-hover": "rgba(250, 250, 250, 0.5)",
    	"color-background-datepicker-button-unselected-active": "rgba(250, 250, 250, 0.5)",
    	"color-background-datepicker-button-selected-default": "#efefef",
    	"color-background-datepicker-button-selected-hover": "#efefef",
    	"color-background-datepicker-button-selected-active": "#efefef",
    	"color-background-formfield-primary": "#030303",
    	"color-background-formfield-disabled": "#404040",
    	"color-background-formfield-selected": "#efefef",
    	"color-background-iconbutton-semitransparentdark-default": "rgba(255, 255, 255, 0.8)",
    	"color-background-iconbutton-semitransparentdark-hover": "#f0f0f0",
    	"color-background-iconbutton-semitransparentdark-active": "#e0e0e0",
    	"color-background-indicator": "#fe5a1d",
    	"color-background-mask-wash": "rgba(0, 0, 0, 0.04)",
    	"color-background-overlay": "#2b2b2b",
    	"color-background-popover-primary": "#2b2b2b",
    	"color-background-popover-secondary": "#efefef",
    	"color-background-popover-education": "#a5a7ec",
    	"color-background-tabs-default-base": "#111111",
    	"color-background-tabs-default-hover": "#767676",
    	"color-background-tabs-default-active": "#535353",
    	"color-background-tabs-transparent-base": "rgba(0, 0, 0, 0)",
    	"color-background-tabs-transparent-hover": "rgba(0, 0, 0, 0.06)",
    	"color-background-tabs-transparent-active": "rgba(0, 0, 0, 0.1)",
    	"color-background-tag-primary-default": "#767676",
    	"color-background-tag-primary-hover": "#535353",
    	"color-background-tag-primary-active": "#666666",
    	"color-background-tag-error-default": "#f47171",
    	"color-background-tag-error-hover": "#cf001f",
    	"color-background-tag-error-active": "#b8001b",
    	"color-background-tag-warning-default": "#fdc900",
    	"color-background-tag-warning-hover": "#e18d00",
    	"color-background-tag-warning-active": "#d86800",
    	"color-background-searchguide-default-10": "#e9e4ff",
    	"color-background-searchguide-default-11": "#767676",
    	"color-background-searchguide-default-01": "#c5c6f5",
    	"color-background-searchguide-default-02": "#a4f9ac",
    	"color-background-searchguide-default-03": "#ffc388",
    	"color-background-searchguide-default-04": "#fcbbbb",
    	"color-background-searchguide-default-05": "#d5c7ff",
    	"color-background-searchguide-default-06": "#e2e2fa",
    	"color-background-searchguide-default-07": "#c3f9c2",
    	"color-background-searchguide-default-08": "#ffe0c2",
    	"color-background-searchguide-default-09": "#fcbbbb",
    	"color-background-searchguide-hover-10": "#e9e4ff",
    	"color-background-searchguide-hover-11": "#767676",
    	"color-background-searchguide-hover-01": "#c5c6f5",
    	"color-background-searchguide-hover-02": "#a4f9ac",
    	"color-background-searchguide-hover-03": "#ffc388",
    	"color-background-searchguide-hover-04": "#fcbbbb",
    	"color-background-searchguide-hover-05": "#d5c7ff",
    	"color-background-searchguide-hover-06": "#e2e2fa",
    	"color-background-searchguide-hover-07": "#c3f9c2",
    	"color-background-searchguide-hover-08": "#ffe0c2",
    	"color-background-searchguide-hover-09": "#fcbbbb",
    	"color-background-searchguide-active-10": "#e9e4ff",
    	"color-background-searchguide-active-11": "#767676",
    	"color-background-searchguide-active-01": "#c5c6f5",
    	"color-background-searchguide-active-02": "#a4f9ac",
    	"color-background-searchguide-active-03": "#ffc388",
    	"color-background-searchguide-active-04": "#fcbbbb",
    	"color-background-searchguide-active-05": "#d5c7ff",
    	"color-background-searchguide-active-06": "#e2e2fa",
    	"color-background-searchguide-active-07": "#c3f9c2",
    	"color-background-searchguide-active-08": "#ffe0c2",
    	"color-background-searchguide-active-09": "#fcbbbb",
    	"color-background-segmentedcontrol-container": "#404040",
    	"color-background-segmentedcontrol-tab-selected": "#030303",
    	"color-background-switch-default-selected": "#efefef",
    	"color-background-switch-default-unselected": "#030303",
    	"color-background-switch-disabled-selected": "#ababab",
    	"color-background-switch-disabled-unselected": "#404040",
    	"color-background-switch-hover-selected": "#efefef",
    	"color-background-switch-hover-unselected": "#030303",
    	"color-background-switch-pressed-selected": "#efefef",
    	"color-background-switch-pressed-unselected": "#030303",
    	"color-background-table-footer": "#030303",
    	"color-background-table-row-hover": "#404040",
    	"color-background-table-row-selected": "#404040",
    	"color-background-tagdata-primary": "#767676",
    	"color-background-tagdata-secondary": "#111111",
    	"color-background-tagdata-disabled": "#404040",
    	"color-background-tableofcontents-item-default": "rgba(0, 0, 0, 0)",
    	"color-background-tableofcontents-item-hover": "#767676",
    	"color-background-tiledata-10": "#007a721A",
    	"color-background-tiledata-11": "#f765931A",
    	"color-background-tiledata-12": "#ffc3881A",
    	"color-background-tiledata-01": "#5f62b01A",
    	"color-background-tiledata-02": "#75e4d51A",
    	"color-background-tiledata-03": "#b190ff1A",
    	"color-background-tiledata-04": "#fda6001A",
    	"color-background-tiledata-05": "#a5a7ec1A",
    	"color-background-tiledata-06": "#de2c621A",
    	"color-background-tiledata-07": "#a4f9ac1A",
    	"color-background-tiledata-08": "#812ae71A",
    	"color-background-tiledata-09": "#fe5a1d1A",
    	"color-background-tiledata-neutral": "#cdcdcd1A",
    	"color-background-tiledata-hover": "#767676",
    	"color-background-tiledata-disabled": "#404040",
    	"color-background-video-container-primary": "#f9f9f9",
    	"color-background-video-container-secondary": "rgba(0, 0, 0, 0)",
    	"color-border-container": "#767676",
    	"color-border-default": "#cdcdcd",
    	"color-border-error": "#f47171",
    	"color-border-focus": "rgba(0, 132, 255, 0.5)",
    	"color-border-avatar": "#030303",
    	"color-border-badge-default": "#111111",
    	"color-border-badge-light": "#ffffff",
    	"color-border-badge-dark": "#111111",
    	"color-border-formfield-error-default": "#f47171",
    	"color-border-formfield-error-hover": "#cf001f",
    	"color-border-formfield-disabled": "#404040",
    	"color-border-indicator": "#000000",
    	"color-border-popover-primary": "#212121",
    	"color-border-popover-secondary": "#efefef",
    	"color-border-popover-education": "#a5a7ec",
    	"color-border-pulsar-default": "#0074e8",
    	"color-border-pulsar-hover": "#dce9fa",
    	"color-border-switch-focus-inner": "#cdcdcd",
    	"color-border-switch-disabled-selected": "#111111",
    	"color-border-switch-disabled-unselected": "#767676",
    	"color-border-table-row-selected": "#ffffff",
    	"color-border-tag-disabled": "#ababab",
    	"color-data-visualization-10": "#007a72",
    	"color-data-visualization-11": "#f76593",
    	"color-data-visualization-12": "#ffc388",
    	"color-data-visualization-01": "#5f62b0",
    	"color-data-visualization-02": "#75e4d5",
    	"color-data-visualization-03": "#b190ff",
    	"color-data-visualization-04": "#fda600",
    	"color-data-visualization-05": "#a5a7ec",
    	"color-data-visualization-06": "#de2c62",
    	"color-data-visualization-07": "#a4f9ac",
    	"color-data-visualization-08": "#812ae7",
    	"color-data-visualization-09": "#fe5a1d",
    	"color-data-visualization-primary": "#a5a7ec",
    	"color-data-visualization-success-graph": "#6bec8c",
    	"color-data-visualization-success-text": "#39d377",
    	"color-data-visualization-error-graph": "#f47171",
    	"color-data-visualization-error-text": "#eb4242",
    	"font-size-100": "12px",
    	"font-size-200": "14px",
    	"font-size-300": "16px",
    	"font-size-400": "20px",
    	"font-size-500": "28px",
    	"font-size-600": "36px",
    	"font-size-datepicker-date": "16px",
    	"font-size-datepicker-heading": "20px",
    	"font-weight-normal": "400",
    	"font-weight-semibold": "600",
    	"font-weight-bold": "700",
    	"font-weight-datepicker-date": "400",
    	"font-weight-datepicker-heading": "700",
    	"font-family-default-latin": "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen-Sans, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', Ubuntu, Cantarell, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', Helvetica, 'ヒラギノ角ゴ Pro W3', 'メイリオ', Meiryo, 'ＭＳ Ｐゴシック', Arial, sans-serif",
    	"font-family-default-japanese": "'SF Pro JP', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen-Sans, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', Ubuntu, Cantarell, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', Helvetica, 'ヒラギノ角ゴ Pro W3', 'Hiragino Kaku Gothic Pro', 'メイリオ', Meiryo, 'ＭＳ Ｐゴシック', Arial, sans-serif",
    	"font-family-code": "SFMono-Medium, 'SF Mono', 'Segoe UI Mono', 'Roboto Mono', 'Ubuntu Mono', Menlo, Consolas, Courier, monospace",
    	"font-family-datepicker-date": "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen-Sans, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', Ubuntu, Cantarell, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', Helvetica, 'ヒラギノ角ゴ Pro W3', 'メイリオ', Meiryo, 'ＭＳ Ｐゴシック', Arial, sans-serif",
    	"font-family-datepicker-heading": "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen-Sans, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', Ubuntu, Cantarell, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', Helvetica, 'ヒラギノ角ゴ Pro W3', 'メイリオ', Meiryo, 'ＭＳ Ｐゴシック', Arial, sans-serif",
    	"font-letterspacing-datepicker-date": "normal",
    	"font-letterspacing-datepicker-heading": "normal",
    	"font-lineheight-datepicker-date": "22px",
    	"font-lineheight-datepicker-heading": "normal",
    	"font-textdecoration-datepicker-date": "none",
    	"font-textdecoration-datepicker-heading": "none",
    	"opacity-0": "0",
    	"opacity-100": "0.04",
    	"opacity-200": "0.2",
    	"opacity-300": "0.4",
    	"opacity-400": "0.8",
    	"opacity-500": "0.9",
    	"rounding-0": "0px",
    	"rounding-100": "4px",
    	"rounding-200": "8px",
    	"rounding-300": "12px",
    	"rounding-400": "16px",
    	"rounding-500": "20px",
    	"rounding-600": "24px",
    	"rounding-700": "28px",
    	"rounding-800": "32px",
    	"rounding-pill": "999px",
    	"rounding-circle": "50%",
    	"rounding-datepicker-container": "16px",
    	"rounding-datepicker-days": "50%",
    	"rounding-datepicker-navigation": "50%",
    	"rounding-datepicker-range-start": "50% 0px 0px 50%",
    	"rounding-datepicker-range-middle": "0px",
    	"rounding-datepicker-range-end": "0px 50% 50% 0px",
    	"space-0": "0px",
    	"space-100": "4px",
    	"space-200": "8px",
    	"space-300": "12px",
    	"space-400": "16px",
    	"space-500": "20px",
    	"space-600": "24px",
    	"space-700": "28px",
    	"space-800": "32px",
    	"space-900": "36px",
    	"space-1000": "40px",
    	"space-1100": "44px",
    	"space-1200": "48px",
    	"space-1300": "52px",
    	"space-1400": "56px",
    	"space-1500": "60px",
    	"space-1600": "64px",
    	"space-negative-100": "-4px",
    	"space-negative-200": "-8px",
    	"space-negative-300": "-12px",
    	"space-negative-400": "-16px",
    	"space-negative-500": "-20px",
    	"space-negative-600": "-24px",
    	"space-negative-700": "-28px",
    	"space-negative-800": "-32px",
    	"space-negative-900": "-36px",
    	"space-negative-1000": "-40px",
    	"space-negative-1100": "-44px",
    	"space-negative-1200": "-48px",
    	"space-negative-1300": "-52px",
    	"space-negative-1400": "-56px",
    	"space-negative-1500": "-60px",
    	"space-negative-1600": "-64px",
    	"elevation-floating": "none",
    	"elevation-raised-top": "0px 0.5px 0px 0px rgba(249, 249, 249, 0)",
    	"elevation-raised-bottom": "0px -0.5px 0px 0px rgba(249, 249, 249, 0)",
    	"elevation-datepicker": "0px 0px 8px 0px rgba(250, 250, 250, 0.06)"
    };

    var lightColorDesignTokens = {
    	"color-red-pushpin-0": "#fff7f7",
    	"color-red-pushpin-50": "#ffebeb",
    	"color-red-pushpin-100": "#ffe0e0",
    	"color-red-pushpin-200": "#fcbbbb",
    	"color-red-pushpin-300": "#f47171",
    	"color-red-pushpin-400": "#eb4242",
    	"color-red-pushpin-450": "#e60023",
    	"color-red-pushpin-500": "#cc0000",
    	"color-red-pushpin-600": "#b60000",
    	"color-red-pushpin-700": "#9b0000",
    	"color-red-pushpin-800": "#800000",
    	"color-red-pushpin-900": "#660000",
    	"color-pink-flaminglow-0": "#fff8fa",
    	"color-pink-flaminglow-50": "#ffebf1",
    	"color-pink-flaminglow-100": "#ffdfe9",
    	"color-pink-flaminglow-200": "#ffbed2",
    	"color-pink-flaminglow-300": "#fe8eb1",
    	"color-pink-flaminglow-400": "#f76593",
    	"color-pink-flaminglow-450": "#ee376a",
    	"color-pink-flaminglow-500": "#de2c62",
    	"color-pink-flaminglow-600": "#c31952",
    	"color-pink-flaminglow-700": "#a30c4a",
    	"color-pink-flaminglow-800": "#82053e",
    	"color-pink-flaminglow-900": "#630233",
    	"color-blue-periwinkle-0": "#f8f8fe",
    	"color-blue-periwinkle-50": "#ededfc",
    	"color-blue-periwinkle-100": "#e2e2fa",
    	"color-blue-periwinkle-200": "#c5c6f5",
    	"color-blue-periwinkle-300": "#a5a7ec",
    	"color-blue-periwinkle-400": "#9194e3",
    	"color-blue-periwinkle-450": "#7d80da",
    	"color-blue-periwinkle-500": "#7073c5",
    	"color-blue-periwinkle-600": "#5f62b0",
    	"color-blue-periwinkle-700": "#4e5095",
    	"color-blue-periwinkle-800": "#3e407a",
    	"color-blue-periwinkle-900": "#2e305e",
    	"color-teal-spabattical-0": "#f7fdfc",
    	"color-teal-spabattical-50": "#e6faf5",
    	"color-teal-spabattical-100": "#ccf6ee",
    	"color-teal-spabattical-200": "#75e4d5",
    	"color-teal-spabattical-300": "#48d5c6",
    	"color-teal-spabattical-400": "#26c0b4",
    	"color-teal-spabattical-450": "#009990",
    	"color-teal-spabattical-500": "#00857c",
    	"color-teal-spabattical-600": "#006b6c",
    	"color-teal-spabattical-700": "#005c62",
    	"color-teal-spabattical-800": "#005062",
    	"color-teal-spabattical-900": "#003440",
    	"color-green-matchacado-0": "#f6fdf5",
    	"color-green-matchacado-50": "#e3fae1",
    	"color-green-matchacado-100": "#c3f9c2",
    	"color-green-matchacado-200": "#a4f9ac",
    	"color-green-matchacado-300": "#6bec8c",
    	"color-green-matchacado-400": "#39d377",
    	"color-green-matchacado-450": "#1dad65",
    	"color-green-matchacado-500": "#008753",
    	"color-green-matchacado-600": "#005f3e",
    	"color-green-matchacado-700": "#00422c",
    	"color-green-matchacado-800": "#003020",
    	"color-green-matchacado-900": "#00261a",
    	"color-purple-mysticool-0": "#f8f7ff",
    	"color-purple-mysticool-50": "#f0edff",
    	"color-purple-mysticool-100": "#e9e4ff",
    	"color-purple-mysticool-200": "#d5c7ff",
    	"color-purple-mysticool-300": "#b190ff",
    	"color-purple-mysticool-400": "#9e68ff",
    	"color-purple-mysticool-450": "#8a39fa",
    	"color-purple-mysticool-500": "#812ae7",
    	"color-purple-mysticool-600": "#6b16ca",
    	"color-purple-mysticool-700": "#550aa9",
    	"color-purple-mysticool-800": "#400387",
    	"color-purple-mysticool-900": "#2c0066",
    	"color-orange-tigerflame-0": "#fff9f6",
    	"color-orange-tigerflame-50": "#ffeddb",
    	"color-orange-tigerflame-100": "#ffe0c2",
    	"color-orange-tigerflame-200": "#ffc388",
    	"color-orange-tigerflame-300": "#ffa350",
    	"color-orange-tigerflame-400": "#ff7e27",
    	"color-orange-tigerflame-450": "#fe5a1d",
    	"color-orange-tigerflame-500": "#e04f19",
    	"color-orange-tigerflame-600": "#c24515",
    	"color-orange-tigerflame-700": "#a33b11",
    	"color-orange-tigerflame-800": "#85300e",
    	"color-orange-tigerflame-900": "#66240a",
    	"color-yellow-caramellow-0": "#fffedb",
    	"color-yellow-caramellow-50": "#fffebb",
    	"color-yellow-caramellow-100": "#fffd92",
    	"color-yellow-caramellow-200": "#fae600",
    	"color-yellow-caramellow-300": "#fdc900",
    	"color-yellow-caramellow-400": "#e18d00",
    	"color-yellow-caramellow-450": "#d86800",
    	"color-yellow-caramellow-500": "#bd5b00",
    	"color-yellow-caramellow-600": "#aa4900",
    	"color-yellow-caramellow-700": "#943a00",
    	"color-yellow-caramellow-800": "#7c2d00",
    	"color-yellow-caramellow-900": "#662400",
    	"color-white-mochimalist-0": "#ffffff",
    	"color-gray-roboflow-50": "#f9f9f9",
    	"color-gray-roboflow-100": "#f1f1f1",
    	"color-gray-roboflow-200": "#e9e9e9",
    	"color-gray-roboflow-300": "#cdcdcd",
    	"color-gray-roboflow-400": "#a5a5a5",
    	"color-gray-roboflow-500": "#767676",
    	"color-gray-roboflow-550": "#5f5f5f",
    	"color-gray-roboflow-600": "#4a4a4a",
    	"color-gray-roboflow-700": "#2b2b2b",
    	"color-gray-roboflow-800": "#191919",
    	"color-black-cosmicore-900": "#111111",
    	"color-transparent": "rgba(0, 0, 0, 0)",
    	"color-text-default": "#111111",
    	"color-text-subtle": "#767676",
    	"color-text-success": "#005f3e",
    	"color-text-disabled": "#a5a5a5",
    	"color-text-error": "#cc0000",
    	"color-text-warning": "#bd5b00",
    	"color-text-inverse": "#ffffff",
    	"color-text-dark": "#111111",
    	"color-text-light": "#ffffff",
    	"color-text-shopping": "#7073c5",
    	"color-text-link": "#4e5095",
    	"color-text-formfield-default": "#111111",
    	"color-text-formfield-disabled": "#767676",
    	"color-text-formfield-placeholder": "#767676",
    	"color-icon-default": "#111111",
    	"color-icon-subtle": "#767676",
    	"color-icon-subtle-accent": "#5f5f5f",
    	"color-icon-success": "#005f3e",
    	"color-icon-disabled": "#a5a5a5",
    	"color-icon-error": "#cc0000",
    	"color-icon-warning": "#bd5b00",
    	"color-icon-info": "#7073c5",
    	"color-icon-recommendation": "#812ae7",
    	"color-icon-inverse": "#ffffff",
    	"color-icon-shopping": "#7073c5",
    	"color-icon-brand-primary": "#fe5a1d",
    	"color-icon-light": "#ffffff",
    	"color-icon-dark": "#111111",
    	"color-icon-avatar-default": "#111111",
    	"color-background-default": "#ffffff",
    	"color-background-info-base": "#7073c5",
    	"color-background-info-weak": "#e2e2fa",
    	"color-background-info-strong": "#5f62b0",
    	"color-background-error-base": "#cc0000",
    	"color-background-error-weak": "#ffe0e0",
    	"color-background-warning-base": "#bd5b00",
    	"color-background-warning-weak": "#ffe0c2",
    	"color-background-success-base": "#008753",
    	"color-background-success-weak": "#c3f9c2",
    	"color-background-recommendation-base": "#812ae7",
    	"color-background-recommendation-weak": "#e9e4ff",
    	"color-background-neutral": "#767676",
    	"color-background-shopping": "#7073c5",
    	"color-background-primary-base": "#fe5a1d",
    	"color-background-primary-strong": "#c24515",
    	"color-background-primary-weak": "#ffa350",
    	"color-background-secondary-base": "#e9e9e9",
    	"color-background-secondary-strong": "#a5a5a5",
    	"color-background-secondary-weak": "#cdcdcd",
    	"color-background-tertiary-base": "#767676",
    	"color-background-tertiary-strong": "#2b2b2b",
    	"color-background-tertiary-weak": "#cdcdcd",
    	"color-background-selected-base": "#111111",
    	"color-background-selected-strong": "#2b2b2b",
    	"color-background-selected-weak": "#a5a5a5",
    	"color-background-inverse-base": "#111111",
    	"color-background-inverse-strong": "#e9e9e9",
    	"color-background-brand": "#fe5a1d",
    	"color-background-education": "#7073c5",
    	"color-background-wash-dark": "rgba(0, 0, 0, 0.8)",
    	"color-background-wash-light": "rgba(255, 255, 255, 0.9)",
    	"color-background-dark": "#111111",
    	"color-background-light": "#ffffff",
    	"color-background-elevation-accent": "#f1f1f1",
    	"color-background-elevation-floating": "rgba(0, 0, 0, 0)",
    	"color-background-elevation-raised": "rgba(0, 0, 0, 0)",
    	"color-background-avatar-placeholder": "#efefef",
    	"color-background-avatar-wash": "rgba(0, 0, 0, 0.06)",
    	"color-background-badge-neutral-default": "#767676",
    	"color-background-badge-neutral-hover": "#767676",
    	"color-background-badge-info-default": "#7073c5",
    	"color-background-badge-info-hover": "#5f62b0",
    	"color-background-badge-error-default": "#cc0000",
    	"color-background-badge-error-hover": "#cc0000",
    	"color-background-badge-warning-default": "#bd5b00",
    	"color-background-badge-warning-hover": "#bd5b00",
    	"color-background-badge-success-default": "#008753",
    	"color-background-badge-success-hover": "#008753",
    	"color-background-badge-recommendation-default": "#812ae7",
    	"color-background-badge-recommendation-hover": "#812ae7",
    	"color-background-badge-lightwash-default": "rgba(255, 255, 255, 0.9)",
    	"color-background-badge-lightwash-hover": "rgba(255, 255, 255, 0.9)",
    	"color-background-badge-darkwash-default": "rgba(0, 0, 0, 0.8)",
    	"color-background-badge-darkwash-hover": "rgba(0, 0, 0, 0.8)",
    	"color-background-box-default": "#ffffff",
    	"color-background-box-info-base": "#7073c5",
    	"color-background-box-info-weak": "#e2e2fa",
    	"color-background-box-error-base": "#cc0000",
    	"color-background-box-error-weak": "#ffe0e0",
    	"color-background-box-warning-base": "#bd5b00",
    	"color-background-box-warning-weak": "#ffe0c2",
    	"color-background-box-success-base": "#008753",
    	"color-background-box-success-weak": "#c3f9c2",
    	"color-background-box-recommendation-base": "#812ae7",
    	"color-background-box-recommendation-weak": "#e9e4ff",
    	"color-background-box-shopping": "#7073c5",
    	"color-background-box-primary": "#fe5a1d",
    	"color-background-box-secondary": "#e9e9e9",
    	"color-background-box-tertiary": "#767676",
    	"color-background-box-selected": "#111111",
    	"color-background-box-inverse": "#111111",
    	"color-background-box-brand": "#fe5a1d",
    	"color-background-box-education": "#7073c5",
    	"color-background-box-elevation-accent": "#f1f1f1",
    	"color-background-box-elevation-floating": "rgba(0, 0, 0, 0)",
    	"color-background-box-elevation-raised": "rgba(0, 0, 0, 0)",
    	"color-background-box-lightwash": "#e2e2e2",
    	"color-background-box-darkwash": "#dadada",
    	"color-background-box-transparentdarkgray": "rgba(51, 51, 51, 0.8)",
    	"color-background-box-dark": "#111111",
    	"color-background-box-light": "#ffffff",
    	"color-background-box-transparent": "rgba(0, 0, 0, 0)",
    	"color-background-button-primary-default": "#fe5a1d",
    	"color-background-button-primary-hover": "#c24515",
    	"color-background-button-primary-active": "#a3081a",
    	"color-background-button-primary-disabled": "#e9e9e9",
    	"color-background-button-secondary-default": "#e9e9e9",
    	"color-background-button-secondary-hover": "#e2e2e2",
    	"color-background-button-secondary-active": "#dadada",
    	"color-background-button-secondary-disabled": "#e9e9e9",
    	"color-background-button-tertiary-default": "rgba(0, 0, 0, 0)",
    	"color-background-button-tertiary-hover": "rgba(0, 0, 0, 0.06)",
    	"color-background-button-tertiary-active": "rgba(0, 0, 0, 0.1)",
    	"color-background-button-tertiary-disabled": "#e9e9e9",
    	"color-background-button-elevation-default": "rgba(0, 0, 0, 0)",
    	"color-background-button-elevation-hover": "rgba(0, 0, 0, 0.06)",
    	"color-background-button-elevation-active": "rgba(0, 0, 0, 0.1)",
    	"color-background-button-elevation-disabled": "#e9e9e9",
    	"color-background-button-shopping-default": "#7073c5",
    	"color-background-button-shopping-hover": "#4a8ad4",
    	"color-background-button-shopping-active": "#4a85c9",
    	"color-background-button-white-default": "#ffffff",
    	"color-background-button-white-hover": "#f0f0f0",
    	"color-background-button-white-active": "#e0e0e0",
    	"color-background-button-white-disabled": "#e9e9e9",
    	"color-background-button-dark-default": "#111111",
    	"color-background-button-dark-hover": "#000000",
    	"color-background-button-dark-active": "#000000",
    	"color-background-button-light-default": "#ffffff",
    	"color-background-button-light-hover": "#f8f7f2",
    	"color-background-button-light-active": "#f8f7f2",
    	"color-background-button-gray-default": "#767676",
    	"color-background-button-gray-hover": "#878787",
    	"color-background-button-gray-active": "#828282",
    	"color-background-button-gray-disabled": "#e9e9e9",
    	"color-background-button-semitransparentdefault-default": "rgba(255, 255, 255, 0.8)",
    	"color-background-button-semitransparentdefault-hover": "#f0f0f0",
    	"color-background-button-semitransparentdefault-active": "#e0e0e0",
    	"color-background-button-semitransparentwhite-default": "rgba(255, 255, 255, 0.8)",
    	"color-background-button-semitransparentwhite-hover": "#f0f0f0",
    	"color-background-button-semitransparentwhite-active": "rgba(255, 255, 255, 0.8)",
    	"color-background-button-semitransparentwhite-disabled": "#e9e9e9",
    	"color-background-button-semitransparentdark-default": "rgba(51, 51, 51, 0.8)",
    	"color-background-button-semitransparentdark-hover": "#121212",
    	"color-background-button-semitransparentdark-active": "#1f1f1f",
    	"color-background-button-semitransparentdark-disabled": "#e9e9e9",
    	"color-background-button-transparentdarkbackground-default": "rgba(0, 0, 0, 0)",
    	"color-background-button-transparentdarkbackground-hover": "rgba(0, 0, 0, 0.06)",
    	"color-background-button-transparentdarkbackground-active": "rgba(0, 0, 0, 0.1)",
    	"color-background-button-transparentdarkbackground-disabled": "#e9e9e9",
    	"color-background-button-disabled-default": "#e9e9e9",
    	"color-background-button-selected-default": "#111111",
    	"color-background-button-selected-disabled": "#111111",
    	"color-background-chartgraph-neutral": "#767676",
    	"color-background-combobox-item-default": "rgba(0, 0, 0, 0)",
    	"color-background-combobox-item-hover": "#efefef",
    	"color-background-checkbox-disabled": "#efefef",
    	"color-background-checkbox-checked-default": "#111111",
    	"color-background-checkbox-checked-error": "#111111",
    	"color-background-checkbox-unchecked-default": "#ffffff",
    	"color-background-checkbox-unchecked-error": "#ffffff",
    	"color-background-datepicker-container": "#ffffff",
    	"color-background-datepicker-range-default": "rgba(0, 0, 0, 0.06)",
    	"color-background-datepicker-range-hover": "rgba(0, 0, 0, 0.06)",
    	"color-background-datepicker-range-active": "rgba(0, 0, 0, 0.06)",
    	"color-background-datepicker-button-unselected-default": "#ffffff",
    	"color-background-datepicker-button-unselected-hover": "rgba(0, 0, 0, 0.06)",
    	"color-background-datepicker-button-unselected-active": "rgba(0, 0, 0, 0.06)",
    	"color-background-datepicker-button-selected-default": "#111111",
    	"color-background-datepicker-button-selected-hover": "#111111",
    	"color-background-datepicker-button-selected-active": "#111111",
    	"color-background-formfield-primary": "#ffffff",
    	"color-background-formfield-disabled": "#efefef",
    	"color-background-formfield-selected": "#111111",
    	"color-background-iconbutton-semitransparentdark-default": "rgba(51, 51, 51, 0.8)",
    	"color-background-iconbutton-semitransparentdark-hover": "#121212",
    	"color-background-iconbutton-semitransparentdark-active": "#1f1f1f",
    	"color-background-iconbutton-semitransparentdark-disabled-default": "#e9e9e9",
    	"color-background-iconbutton-semitransparentdark-disabled-selected": "#e9e9e9",
    	"color-background-indicator": "#fe5a1d",
    	"color-background-mask-wash": "rgba(0, 0, 0, 0.04)",
    	"color-background-overlay": "#ffffff",
    	"color-background-popover-primary": "#ffffff",
    	"color-background-popover-secondary": "#111111",
    	"color-background-popover-education": "#7073c5",
    	"color-background-tabs-default-base": "#ffffff",
    	"color-background-tabs-default-hover": "#e9e9e9",
    	"color-background-tabs-default-active": "#e2e2e2",
    	"color-background-tabs-transparent-base": "rgba(0, 0, 0, 0)",
    	"color-background-tabs-transparent-hover": "rgba(0, 0, 0, 0.06)",
    	"color-background-tabs-transparent-active": "rgba(0, 0, 0, 0.1)",
    	"color-background-tag-primary-default": "#e9e9e9",
    	"color-background-tag-primary-hover": "#e2e2e2",
    	"color-background-tag-primary-active": "#dadada",
    	"color-background-tag-error-default": "#cc0000",
    	"color-background-tag-error-hover": "#ad081b",
    	"color-background-tag-error-active": "#a3081a",
    	"color-background-tag-warning-default": "#bd5b00",
    	"color-background-tag-warning-hover": "#aa4900",
    	"color-background-tag-warning-active": "#943a00",
    	"color-background-searchguide-default-10": "#e9e4ff",
    	"color-background-searchguide-default-11": "#e9e9e9",
    	"color-background-searchguide-default-01": "#c5c6f5",
    	"color-background-searchguide-default-02": "#a4f9ac",
    	"color-background-searchguide-default-03": "#ffc388",
    	"color-background-searchguide-default-04": "#fcbbbb",
    	"color-background-searchguide-default-05": "#d5c7ff",
    	"color-background-searchguide-default-06": "#e2e2fa",
    	"color-background-searchguide-default-07": "#c3f9c2",
    	"color-background-searchguide-default-08": "#ffe0c2",
    	"color-background-searchguide-default-09": "#fcbbbb",
    	"color-background-searchguide-hover-10": "#e9e4ff",
    	"color-background-searchguide-hover-11": "#e9e9e9",
    	"color-background-searchguide-hover-01": "#c5c6f5",
    	"color-background-searchguide-hover-02": "#a4f9ac",
    	"color-background-searchguide-hover-03": "#ffc388",
    	"color-background-searchguide-hover-04": "#fcbbbb",
    	"color-background-searchguide-hover-05": "#d5c7ff",
    	"color-background-searchguide-hover-06": "#e2e2fa",
    	"color-background-searchguide-hover-07": "#c3f9c2",
    	"color-background-searchguide-hover-08": "#ffe0c2",
    	"color-background-searchguide-hover-09": "#fcbbbb",
    	"color-background-searchguide-active-10": "#e9e4ff",
    	"color-background-searchguide-active-11": "#e9e9e9",
    	"color-background-searchguide-active-01": "#c5c6f5",
    	"color-background-searchguide-active-02": "#a4f9ac",
    	"color-background-searchguide-active-03": "#ffc388",
    	"color-background-searchguide-active-04": "#fcbbbb",
    	"color-background-searchguide-active-05": "#d5c7ff",
    	"color-background-searchguide-active-06": "#e2e2fa",
    	"color-background-searchguide-active-07": "#c3f9c2",
    	"color-background-searchguide-active-08": "#ffe0c2",
    	"color-background-searchguide-active-09": "#fcbbbb",
    	"color-background-segmentedcontrol-container": "#efefef",
    	"color-background-segmentedcontrol-tab-selected": "#ffffff",
    	"color-background-switch-default-selected": "#111111",
    	"color-background-switch-default-unselected": "#ffffff",
    	"color-background-switch-disabled-selected": "#767676",
    	"color-background-switch-disabled-unselected": "#efefef",
    	"color-background-switch-hover-selected": "#111111",
    	"color-background-switch-hover-unselected": "#ffffff",
    	"color-background-switch-pressed-selected": "#111111",
    	"color-background-switch-pressed-unselected": "#ffffff",
    	"color-background-table-footer": "#ffffff",
    	"color-background-table-row-hover": "#efefef",
    	"color-background-table-row-selected": "#efefef",
    	"color-background-tagdata-primary": "#e9e9e9",
    	"color-background-tagdata-secondary": "#ffffff",
    	"color-background-tagdata-disabled": "#efefef",
    	"color-background-tableofcontents-item-default": "rgba(0, 0, 0, 0)",
    	"color-background-tableofcontents-item-hover": "#e9e9e9",
    	"color-background-tiledata-10": "#0050621A",
    	"color-background-tiledata-11": "#de2c621A",
    	"color-background-tiledata-12": "#66240a1A",
    	"color-background-tiledata-01": "#3e407a1A",
    	"color-background-tiledata-02": "#11a69c1A",
    	"color-background-tiledata-03": "#924af71A",
    	"color-background-tiledata-04": "#d177111A",
    	"color-background-tiledata-05": "#0081fe1A",
    	"color-background-tiledata-06": "#ff53831A",
    	"color-background-tiledata-07": "#00ab551A",
    	"color-background-tiledata-08": "#4003871A",
    	"color-background-tiledata-09": "#f2681f1A",
    	"color-background-tiledata-neutral": "#7676761A",
    	"color-background-tiledata-hover": "#e9e9e9",
    	"color-background-tiledata-disabled": "#efefef",
    	"color-background-video-container-primary": "#111111",
    	"color-background-video-container-secondary": "rgba(0, 0, 0, 0)",
    	"color-border-container": "#cdcdcd",
    	"color-border-default": "#767676",
    	"color-border-error": "#cc0000",
    	"color-border-focus": "rgba(0, 132, 255, 0.5)",
    	"color-border-avatar": "#ffffff",
    	"color-border-badge-default": "#ffffff",
    	"color-border-badge-light": "#ffffff",
    	"color-border-badge-dark": "#111111",
    	"color-border-button-hover": "#cdcdcd",
    	"color-border-button-pressed": "#cdcdcd",
    	"color-border-checkbox-checked-default": "#111111",
    	"color-border-checkbox-checked-error": "#cc0000",
    	"color-border-checkbox-disabled": "#efefef",
    	"color-border-checkbox-unchecked-default": "#767676",
    	"color-border-checkbox-unchecked-error": "#cc0000",
    	"color-border-checkbox-unchecked-hover": "#a5a5a5",
    	"color-border-checkbox-unchecked-pressed": "#a5a5a5",
    	"color-border-formfield-error-default": "#cc0000",
    	"color-border-formfield-error-hover": "#ad081b",
    	"color-border-formfield-disabled": "#efefef",
    	"color-border-indicator": "#ffffff",
    	"color-border-popover-primary": "#ffffff",
    	"color-border-popover-secondary": "#111111",
    	"color-border-popover-education": "#7073c5",
    	"color-border-pulsar-default": "#0074e8",
    	"color-border-pulsar-hover": "#dce9fa",
    	"color-border-switch-default-selected": "#111111",
    	"color-border-switch-default-unselected": "#767676",
    	"color-border-switch-disabled-selected": "#ffffff",
    	"color-border-switch-disabled-unselected": "#cdcdcd",
    	"color-border-switch-focus-inner": "#767676",
    	"color-border-switch-focus-outer": "#767676",
    	"color-border-switch-hover-unselected": "#767676",
    	"color-border-switch-pressed-unselected": "#767676",
    	"color-border-table-row-selected": "#111111",
    	"color-border-tag-disabled": "#767676",
    	"color-data-visualization-10": "#005062",
    	"color-data-visualization-11": "#de2c62",
    	"color-data-visualization-12": "#66240a",
    	"color-data-visualization-01": "#3e407a",
    	"color-data-visualization-02": "#11a69c",
    	"color-data-visualization-03": "#924af7",
    	"color-data-visualization-04": "#d17711",
    	"color-data-visualization-05": "#0081fe",
    	"color-data-visualization-06": "#ff5383",
    	"color-data-visualization-07": "#00ab55",
    	"color-data-visualization-08": "#400387",
    	"color-data-visualization-09": "#f2681f",
    	"color-data-visualization-primary": "#0081fe",
    	"color-data-visualization-success-graph": "#008753",
    	"color-data-visualization-success-text": "#005f3e",
    	"color-data-visualization-error-graph": "#ed0000",
    	"color-data-visualization-error-text": "#cc0000",
    	"font-size-100": "12px",
    	"font-size-200": "14px",
    	"font-size-300": "16px",
    	"font-size-400": "20px",
    	"font-size-500": "28px",
    	"font-size-600": "36px",
    	"font-size-datepicker-date": "16px",
    	"font-size-datepicker-heading": "20px",
    	"font-weight-normal": "400",
    	"font-weight-semibold": "600",
    	"font-weight-bold": "700",
    	"font-weight-datepicker-date": "400",
    	"font-weight-datepicker-heading": "700",
    	"font-family-default-latin": "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen-Sans, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', Ubuntu, Cantarell, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', Helvetica, 'ヒラギノ角ゴ Pro W3', 'メイリオ', Meiryo, 'ＭＳ Ｐゴシック', Arial, sans-serif",
    	"font-family-default-japanese": "'SF Pro JP', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen-Sans, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', Ubuntu, Cantarell, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', Helvetica, 'ヒラギノ角ゴ Pro W3', 'Hiragino Kaku Gothic Pro', 'メイリオ', Meiryo, 'ＭＳ Ｐゴシック', Arial, sans-serif",
    	"font-family-code": "SFMono-Medium, 'SF Mono', 'Segoe UI Mono', 'Roboto Mono', 'Ubuntu Mono', Menlo, Consolas, Courier, monospace",
    	"font-family-datepicker-date": "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen-Sans, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', Ubuntu, Cantarell, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', Helvetica, 'ヒラギノ角ゴ Pro W3', 'メイリオ', Meiryo, 'ＭＳ Ｐゴシック', Arial, sans-serif",
    	"font-family-datepicker-heading": "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen-Sans, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', Ubuntu, Cantarell, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', Helvetica, 'ヒラギノ角ゴ Pro W3', 'メイリオ', Meiryo, 'ＭＳ Ｐゴシック', Arial, sans-serif",
    	"font-letterspacing-datepicker-date": "normal",
    	"font-letterspacing-datepicker-heading": "normal",
    	"font-lineheight-datepicker-date": "22px",
    	"font-lineheight-datepicker-heading": "normal",
    	"font-textdecoration-datepicker-date": "none",
    	"font-textdecoration-datepicker-heading": "none",
    	"opacity-0": "0",
    	"opacity-100": "0.04",
    	"opacity-200": "0.2",
    	"opacity-300": "0.4",
    	"opacity-400": "0.8",
    	"opacity-500": "0.9",
    	"rounding-0": "0px",
    	"rounding-100": "4px",
    	"rounding-200": "8px",
    	"rounding-300": "12px",
    	"rounding-400": "16px",
    	"rounding-500": "20px",
    	"rounding-600": "24px",
    	"rounding-700": "28px",
    	"rounding-800": "32px",
    	"rounding-pill": "999px",
    	"rounding-circle": "50%",
    	"rounding-datepicker-container": "16px",
    	"rounding-datepicker-days": "50%",
    	"rounding-datepicker-navigation": "50%",
    	"rounding-datepicker-range-start": "50% 0px 0px 50%",
    	"rounding-datepicker-range-middle": "0px",
    	"rounding-datepicker-range-end": "0px 50% 50% 0px",
    	"space-0": "0px",
    	"space-100": "4px",
    	"space-200": "8px",
    	"space-300": "12px",
    	"space-400": "16px",
    	"space-500": "20px",
    	"space-600": "24px",
    	"space-700": "28px",
    	"space-800": "32px",
    	"space-900": "36px",
    	"space-1000": "40px",
    	"space-1100": "44px",
    	"space-1200": "48px",
    	"space-1300": "52px",
    	"space-1400": "56px",
    	"space-1500": "60px",
    	"space-1600": "64px",
    	"space-negative-100": "-4px",
    	"space-negative-200": "-8px",
    	"space-negative-300": "-12px",
    	"space-negative-400": "-16px",
    	"space-negative-500": "-20px",
    	"space-negative-600": "-24px",
    	"space-negative-700": "-28px",
    	"space-negative-800": "-32px",
    	"space-negative-900": "-36px",
    	"space-negative-1000": "-40px",
    	"space-negative-1100": "-44px",
    	"space-negative-1200": "-48px",
    	"space-negative-1300": "-52px",
    	"space-negative-1400": "-56px",
    	"space-negative-1500": "-60px",
    	"space-negative-1600": "-64px",
    	"elevation-floating": "0px 0px 8px 0px rgba(0, 0, 0, 0.1)",
    	"elevation-raised-top": "0px 2px 8px 0px rgba(0, 0, 0, 0.12)",
    	"elevation-raised-bottom": "0px -2px 8px 0px rgba(0, 0, 0, 0.12)",
    	"elevation-datepicker": "0px 0px 8px 0px rgba(0, 0, 0, 0.1)"
    };

    const useHexColor = () => {
        const { colorSchemeName } = gestalt.useColorScheme();
        return (vizColor) => {
            if (vizColor === 'neutral') {
                return colorSchemeName === 'lightMode'
                    ? lightColorDesignTokens['color-background-chartgraph-neutral']
                    : darkColorDesignTokens['color-background-chartgraph-neutral'];
            }
            return colorSchemeName === 'lightMode'
                ? lightColorDesignTokens[`color-data-visualization-${vizColor}`]
                : darkColorDesignTokens[`color-data-visualization-${vizColor}`];
        };
    };
    function usePatterns() {
        const hexColor = useHexColor();
        return (jsxRuntime.jsxs("defs", { children: [jsxRuntime.jsx("g", { id: "points-neutral", children: jsxRuntime.jsx("rect", { height: "8", width: "8" }) }), jsxRuntime.jsx("g", { id: "points-01", children: jsxRuntime.jsx("rect", { height: "8", width: "8" }) }), jsxRuntime.jsx("g", { id: "points-02", children: jsxRuntime.jsx("path", { d: "M0,0l4,8h-8z" }) }), jsxRuntime.jsx("g", { id: "points-03", children: jsxRuntime.jsx("path", { d: "M0,0h8l-4,8z" }) }), jsxRuntime.jsx("g", { id: "points-04", children: jsxRuntime.jsx("path", { d: "M36.6629 4.5L44.4605 28.1564L24 42.81L3.53951 28.1564L11.3371 4.5H36.6629Z", transform: "scale(0.22)" }) }), jsxRuntime.jsx("g", { id: "points-05", children: jsxRuntime.jsx("rect", { height: "6", transform: "rotate(45)", width: "6" }) }), jsxRuntime.jsx("g", { id: "points-06", children: jsxRuntime.jsx("rect", { height: "8", width: "8" }) }), jsxRuntime.jsx("g", { id: "points-07", children: jsxRuntime.jsx("path", { d: "M0,0l4,8h-8z" }) }), jsxRuntime.jsx("g", { id: "points-08", children: jsxRuntime.jsx("path", { d: "M24 3.45525L42 13.741V34.259L24 44.5447L6 34.259V13.741L24 3.45525Z", transform: "scale(0.22)" }) }), jsxRuntime.jsx("g", { id: "points-09", children: jsxRuntime.jsx("path", { d: "M24 1.5L48 18.6885L38.8328 46.5H9.16718L0 18.6885L24 1.5Z", transform: "scale(0.22)" }) }), jsxRuntime.jsx("g", { id: "points-10", children: jsxRuntime.jsx("rect", { height: "6", transform: "rotate(45)", width: "6" }) }), jsxRuntime.jsx("g", { id: "points-11", children: jsxRuntime.jsx("path", { d: "M24 3.45525L42 13.741V34.259L24 44.5447L6 34.259V13.741L24 3.45525Z", transform: "scale(0.22)" }) }), jsxRuntime.jsx("g", { id: "points-12", children: jsxRuntime.jsx("path", { d: "M0,0h8l-4,8z" }) }), jsxRuntime.jsx("pattern", { height: "4", id: "pattern-neutral", patternUnits: "userSpaceOnUse", width: "4", children: jsxRuntime.jsx("rect", { fill: hexColor('neutral'), height: "4", width: "4" }) }), jsxRuntime.jsx("pattern", { height: "4", id: "pattern-01", patternUnits: "userSpaceOnUse", width: "4", children: jsxRuntime.jsx("rect", { fill: hexColor('01'), height: "4", width: "4" }) }), jsxRuntime.jsxs("pattern", { height: "5", id: "pattern-02", patternUnits: "userSpaceOnUse", width: "5", children: [jsxRuntime.jsx("rect", { fill: TOKEN_COLOR_WHITE_MOCHIMALIST_0, height: "5", width: "5" }), jsxRuntime.jsx("circle", { cx: "2", cy: "2", fill: hexColor('02'), r: "2" })] }), jsxRuntime.jsxs("pattern", { height: "3", id: "pattern-03", patternUnits: "userSpaceOnUse", width: "3", children: [jsxRuntime.jsx("rect", { fill: TOKEN_COLOR_WHITE_MOCHIMALIST_0, height: "3", width: "3" }), jsxRuntime.jsx("rect", { fill: hexColor('03'), height: "2", width: "2" })] }), jsxRuntime.jsxs("pattern", { height: "7", id: "pattern-04", patternUnits: "userSpaceOnUse", width: "7", children: [jsxRuntime.jsx("rect", { fill: TOKEN_COLOR_WHITE_MOCHIMALIST_0, height: "7", width: "7" }), jsxRuntime.jsx("circle", { cx: "3", cy: "3", fill: TOKEN_COLOR_WHITE_MOCHIMALIST_0, r: "2.5", stroke: hexColor('04'), strokeWidth: "1px" })] }), jsxRuntime.jsxs("pattern", { height: "8", id: "pattern-05", patternUnits: "userSpaceOnUse", width: "8", children: [jsxRuntime.jsx("rect", { fill: hexColor('05'), height: "8", width: "8", x: "0", y: "0" }), jsxRuntime.jsx("path", { d: "M 0 0 L 4 8 L 8 0", fill: "none", stroke: TOKEN_COLOR_WHITE_MOCHIMALIST_0, strokeWidth: "1" })] }), jsxRuntime.jsx("pattern", { height: "4", id: "pattern-06", patternUnits: "userSpaceOnUse", width: "4", children: jsxRuntime.jsx("rect", { fill: TOKEN_COLOR_WHITE_MOCHIMALIST_0, height: "4", stroke: hexColor('06'), strokeWidth: "1px", width: "4" }) }), jsxRuntime.jsxs("pattern", { height: "8", id: "pattern-07", patternTransform: "rotate(90)", patternUnits: "userSpaceOnUse", width: "8", children: [jsxRuntime.jsx("rect", { fill: TOKEN_COLOR_WHITE_MOCHIMALIST_0, height: "8", width: "8" }), jsxRuntime.jsx("path", { d: "M 0 0 L 4 8 L 8 0", fill: "none", stroke: hexColor('07'), strokeWidth: "1" })] }), jsxRuntime.jsxs("pattern", { height: "8", id: "pattern-08", patternUnits: "userSpaceOnUse", width: "8", x: "0", y: "0", children: [jsxRuntime.jsx("rect", { fill: TOKEN_COLOR_WHITE_MOCHIMALIST_0, height: "8", width: "8" }), jsxRuntime.jsx("rect", { fill: hexColor('08'), height: "4", width: "4", x: "0", y: "0" }), jsxRuntime.jsx("rect", { fill: hexColor('08'), height: "4", width: "4", x: "4", y: "4" })] }), jsxRuntime.jsxs("pattern", { height: "4", id: "pattern-09", patternTransform: "rotate(90)", patternUnits: "userSpaceOnUse", width: "4", children: [jsxRuntime.jsx("rect", { fill: TOKEN_COLOR_WHITE_MOCHIMALIST_0, height: "4", width: "4" }), jsxRuntime.jsx("rect", { fill: hexColor('09'), height: "4", width: "2" })] }), jsxRuntime.jsxs("pattern", { height: "8", id: "pattern-10", patternTransform: "rotate(45)", patternUnits: "userSpaceOnUse", width: "8", x: "0", y: "0", children: [jsxRuntime.jsx("rect", { fill: TOKEN_COLOR_WHITE_MOCHIMALIST_0, height: "8", width: "8" }), jsxRuntime.jsx("rect", { fill: hexColor('10'), height: "5", width: "5", x: "0", y: "0" })] }), jsxRuntime.jsxs("pattern", { height: "4", id: "pattern-11", patternTransform: "rotate(180)", patternUnits: "userSpaceOnUse", width: "4", children: [jsxRuntime.jsx("rect", { fill: TOKEN_COLOR_WHITE_MOCHIMALIST_0, height: "4", width: "4" }), jsxRuntime.jsx("rect", { fill: hexColor('11'), height: "4", width: "2" })] }), jsxRuntime.jsxs("pattern", { height: "8", id: "pattern-12", patternTransform: "rotate(45)", patternUnits: "userSpaceOnUse", width: "8", x: "0", y: "0", children: [jsxRuntime.jsx("rect", { fill: hexColor('12'), height: "8", width: "8", x: "0", y: "0" }), jsxRuntime.jsx("rect", { fill: TOKEN_COLOR_WHITE_MOCHIMALIST_0, height: "4", width: "4", x: "0", y: "0" })] }), jsxRuntime.jsx("pattern", { height: "4", id: "pattern-referencearea-01", patternTransform: "rotate(45)", patternUnits: "userSpaceOnUse", width: "4", children: jsxRuntime.jsx("rect", { fill: TOKEN_COLOR_BORDER_CONTAINER, height: "4", width: "2" }) })] }));
    }

    function GraphPoint({ color, cx, cy, noReposition = false }) {
        const hexColor = useHexColor();
        const decalDotCoordCorrection = {
            'neutral': { coordinate: [4, 4] },
            '01': { coordinate: [4, 4] },
            '02': { coordinate: [0, 4], fill: 'empty' },
            '03': { coordinate: [4, 4] },
            '04': { coordinate: [5.5, 5.5], fill: 'empty', stroke: 'bold' },
            '05': { coordinate: [0, 4.5] },
            '06': { coordinate: [4, 4], fill: 'empty' },
            '07': { coordinate: [0, 4] },
            '08': { coordinate: [5.5, 5.5], fill: 'empty', stroke: 'bold' },
            '09': { coordinate: [5.5, 5.5] },
            '10': { coordinate: [0, 4.5], fill: 'empty' },
            '11': { coordinate: [5.5, 5.5] },
            '12': { coordinate: [4, 4], fill: 'empty' },
        };
        const cxCorrection = noReposition ? 0 : decalDotCoordCorrection[color].coordinate[0];
        const cyCorrection = noReposition ? 0 : decalDotCoordCorrection[color].coordinate[1];
        return cy === null ? null : (jsxRuntime.jsx("use", { fill: 
            // @ts-expect-error - TS2339
            decalDotCoordCorrection[color].fill === 'empty'
                ? TOKEN_COLOR_WHITE_MOCHIMALIST_0
                : hexColor(color), href: `#points-${color}`, stroke: hexColor(color), 
            // @ts-expect-error - TS2339
            strokeWidth: decalDotCoordCorrection[color].stroke === 'bold' ? '6' : '1.5', x: cx - cxCorrection, y: cy - cyCorrection }));
    }
    const renderGraphPoint = (options) => {
        function RenderPoint({ cx, cy }) {
            return jsxRuntime.jsx(GraphPoint, { color: options.color, cx: cx, cy: cy }, options.color + cy + cx);
        }
        return RenderPoint;
    };

    /**
     * [LegendIcon](https://gestalt.pinterest.systems/web/chartgraph) should only be used within custom tooltips. See the [custom tooltip variant](https://gestalt.pinterest.systems/web/chartgraph#Tooltip) for implementation guidance.
     */
    function LegendIcon({ payloadData }) {
        const { decal: showVisualPattern } = useChartContext();
        const isAccessible = showVisualPattern === 'visualPattern';
        const { colorSchemeName } = gestalt.useColorScheme();
        // @ts-expect-error - TS2339 - Property 'referenceArea' does not exist on type '{ dataKey: string; name: string; stroke: string | null | undefined; value: number; strokeDasharray: string | number | null | undefined; strokeWidth?: number | undefined; color: string | null | undefined; fill: string | ... 1 more ... | undefined; legendType?: "line" | ... 1 more ... | undefined; isLegend?: boolean |...'.
        if (payloadData.referenceArea === 'default') {
            const dimension = 16;
            return (jsxRuntime.jsx("svg", { "aria-hidden": true, height: dimension, width: dimension, children: jsxRuntime.jsx("rect", { height: dimension, rx: 2, style: { fill: 'url(#pattern-referencearea-01)', strokeOpacity: 0.3 }, width: dimension }) }));
        }
        const source = colorSchemeName === 'lightMode' ? lightColorDesignTokens : darkColorDesignTokens;
        const colorMap = Object.entries({
            'neutral': source['color-background-chartgraph-neutral'],
            '01': source['color-data-visualization-01'],
            '02': source['color-data-visualization-02'],
            '03': source['color-data-visualization-03'],
            '04': source['color-data-visualization-04'],
            '05': source['color-data-visualization-05'],
            '06': source['color-data-visualization-06'],
            '07': source['color-data-visualization-07'],
            '08': source['color-data-visualization-08'],
            '09': source['color-data-visualization-09'],
            '10': source['color-data-visualization-10'],
            '11': source['color-data-visualization-11'],
            '12': source['color-data-visualization-12'],
        });
        // @ts-expect-error - TS2339
        const isLine = payloadData.legendType === 'line' || !!payloadData.strokeWidth;
        // @ts-expect-error - TS2339
        const isBar = payloadData.legendType === 'rect' || !payloadData.strokeWidth;
        if (isBar) {
            const dimension = payloadData.isLegend || isAccessible ? 16 : 8;
            return (jsxRuntime.jsx("svg", { "aria-hidden": true, height: dimension, width: dimension, children: jsxRuntime.jsx("rect", { height: dimension, rx: 2, 
                    // @ts-expect-error - TS2339
                    style: { fill: payloadData.color || payloadData.fill }, width: dimension }) }));
        }
        // @ts-expect-error - TS2339
        const isEstimate = payloadData.strokeDasharray === '8 8';
        if (isLine && isAccessible) {
            const colorId = colorMap
                .map(([colorNumber, color]) => {
                // @ts-expect-error - TS2339
                if (color === payloadData.stroke)
                    return colorNumber;
                return undefined;
            })
                .filter(Boolean);
            const colorPoint = colorId[0];
            return (jsxRuntime.jsxs("svg", { height: "14", viewBox: "0 0 12 12", width: "14", children: [jsxRuntime.jsx("rect", { height: 3, style: { fill: 'transparent' }, width: 1, x: 4, y: 8 }), jsxRuntime.jsx(GraphPoint, { color: colorPoint, cx: 7, cy: 7 }), jsxRuntime.jsx("rect", { height: 3, style: { fill: 'transparent' }, width: 1, x: 4, y: 8 })] }));
        }
        if (isLine && !isEstimate) {
            const dimension = payloadData.isLegend ? 24 : 12;
            return (jsxRuntime.jsx("svg", { height: 16, width: dimension, children: jsxRuntime.jsx("rect", { height: 3, rx: 2, style: { fill: payloadData.stroke }, width: dimension, y: 8 }) }));
        }
        if (isLine && isEstimate) {
            const dimension = payloadData.isLegend ? 24 : 12;
            return (jsxRuntime.jsxs("svg", { height: 16, width: dimension, children: [jsxRuntime.jsx("rect", { fill: payloadData.stroke, height: 3, rx: 1, width: 3, x: 0, y: 8 }), jsxRuntime.jsx("rect", { fill: "transparent", height: 3, width: 2, x: 3, y: 8 }), jsxRuntime.jsx("rect", { fill: payloadData.stroke, height: 3, rx: 1, width: 3, x: 5, y: 8 }), jsxRuntime.jsx("rect", { fill: "transparent", height: 3, width: 2, x: 8, y: 8 }), jsxRuntime.jsx("rect", { fill: payloadData.stroke, height: 3, rx: 1, width: 3, x: 10, y: 8 })] }));
        }
    }

    function renderAxis({ isHorizontalLayout, isHorizontalBiaxialLayout, isVerticalLayout, isTimeSeries, isVerticalBiaxialLayout, range, tickFormatter, labelMap, tickCount, }) {
        const FONT_STYLE_CATEGORIES = {
            fontSize: TOKEN_FONT_SIZE_100,
            fontFamily: TOKEN_FONT_FAMILY_DEFAULT_LATIN,
            fontWeight: TOKEN_FONT_WEIGHT_NORMAL,
        };
        const FONT_STYLE_VALUES = {
            color: TOKEN_COLOR_TEXT_SUBTLE,
            fontSize: TOKEN_FONT_SIZE_100,
            fontFamily: TOKEN_FONT_FAMILY_DEFAULT_LATIN,
            fontWeight: TOKEN_FONT_WEIGHT_NORMAL,
        };
        const isRtl = typeof document === 'undefined' ? false : (document === null || document === void 0 ? void 0 : document.dir) === 'rtl';
        return (jsxRuntime.jsxs(react.Fragment, { children: [isHorizontalLayout && (jsxRuntime.jsxs(react.Fragment, { children: [jsxRuntime.jsx(recharts.XAxis, { axisLine: false, dataKey: "name", domain: isTimeSeries ? !Array.isArray(range) && (range === null || range === void 0 ? void 0 : range.xAxisBottom) : undefined, interval: 0, orientation: "bottom", reversed: isRtl, scale: isTimeSeries ? 'time' : undefined, style: FONT_STYLE_CATEGORIES, tickFormatter: isTimeSeries
                                ? (tickFormatter === null || tickFormatter === void 0 ? void 0 : tickFormatter.xAxisBottom) || (tickFormatter === null || tickFormatter === void 0 ? void 0 : tickFormatter.timeseries)
                                : (value) => (labelMap === null || labelMap === void 0 ? void 0 : labelMap[value]) || value, tickLine: false, type: isTimeSeries ? 'number' : 'category' }), jsxRuntime.jsx(recharts.YAxis, { axisLine: false, domain: Array.isArray(range) ? range : range === null || range === void 0 ? void 0 : range.yAxisLeft, orientation: isRtl ? 'right' : 'left', style: FONT_STYLE_VALUES, tickCount: tickCount, tickFormatter: tickFormatter === null || tickFormatter === void 0 ? void 0 : tickFormatter.yAxisLeft, tickLine: false, yAxisId: "left" })] })), isHorizontalBiaxialLayout && (
                // @ts-expect-error - TS2769 - No overload matches this call.
                jsxRuntime.jsx(recharts.YAxis, { axisLine: false, domain: Array.isArray(range) ? range : range === null || range === void 0 ? void 0 : range.yAxisLeft, orientation: isRtl ? 'left' : 'right', style: FONT_STYLE_VALUES, tickCount: tickCount, tickFormatter: tickFormatter === null || tickFormatter === void 0 ? void 0 : tickFormatter.yAxisRight, tickLine: false, yAxisId: "right" })), isVerticalLayout && (jsxRuntime.jsxs(react.Fragment, { children: [jsxRuntime.jsx(recharts.XAxis, { axisLine: false, domain: range, orientation: "bottom", reversed: isRtl, style: FONT_STYLE_VALUES, tickCount: tickCount, tickFormatter: tickFormatter === null || tickFormatter === void 0 ? void 0 : tickFormatter.xAxisBottom, tickLine: false, type: "number", xAxisId: "bottom" }), jsxRuntime.jsx(recharts.YAxis, { axisLine: false, dataKey: "name", orientation: isRtl ? 'right' : 'left', 
                            // @ts-expect-error - TS2322
                            style: FONT_STYLE_CATEGORIES, tickFormatter: (value) => (labelMap === null || labelMap === void 0 ? void 0 : labelMap[value]) || value, tickLine: false, type: "category" })] })), isVerticalBiaxialLayout && (
                // @ts-expect-error - TS2769 - No overload matches this call.
                jsxRuntime.jsx(recharts.XAxis, { axisLine: false, domain: range, orientation: "top", reversed: isRtl, style: FONT_STYLE_VALUES, tickCount: tickCount, tickFormatter: tickFormatter === null || tickFormatter === void 0 ? void 0 : tickFormatter.xAxisTop, tickLine: false, type: "number", xAxisId: "top" }))] }));
    }

    const colorMap = {
        '0': '01',
        '1': '02',
        '2': '03',
        '3': '04',
        '4': '05',
        '5': '06',
        '6': '07',
        '7': '08',
        '8': '09',
        '9': '10',
        '10': '11',
        '11': '12',
    };
    function renderElements({ elements = [], layout, stacked, hexColor, visualPatternSelected, isHorizontalLayout, isBarRounded, isDarkMode, renderLabel, }) {
        const { length } = elements;
        const lastElementPos = length > 1 ? length - 1 : 1;
        const squaredRadius = [0, 0, 0, 0];
        const roundedRadius = ['vertical', 'verticalBiaxial'].includes(layout)
            ? [0, 4, 4, 0]
            : [4, 4, 0, 0];
        return elements.map((values, idx) => {
            // @ts-expect-error - TS7053
            const defaultColor = colorMap[idx];
            const isBarElement = values.type === 'bar';
            const isLineElement = values.type === 'line';
            const opacityValue = isDarkMode ? 0.6 : 0.4;
            const renderCustomizedLabel = ({ x, y, width, value, height, name, index, }) => renderLabel !== 'none' &&
                renderLabel !== 'auto' &&
                (renderLabel === null || renderLabel === void 0 ? void 0 : renderLabel({ x, y, width, value, height, name, index }));
            const renderDefaultLabel = (props) => (jsxRuntime.jsx(BarLabel, { height: props.height, layout: isHorizontalLayout ? 'vertical' : 'horizontal', value: props.value, width: props.width, x: props.x, y: props.y }));
            // Recharts doesn't recognize wrappers on their components, therefore, needs to be build within ChartGraph
            if (isBarElement) {
                return (jsxRuntime.jsx(recharts.Bar, Object.assign({ barSize: "50%", dataKey: values.id, fill: visualPatternSelected === 'visualPattern'
                        ? `url(#pattern-${values.color || defaultColor})`
                        : hexColor(values.color || defaultColor), isAnimationActive: false, 
                    // @ts-expect-error - TS2769 - No overload matches this call.
                    // eslint-disable-next-line react/no-unstable-nested-components
                    shape: (_a) => {
                        var { height } = _a, props = __rest(_a, ["height"]);
                        return (jsxRuntime.jsx(recharts.Rectangle, Object.assign({}, props, { height: stacked && idx !== 0 && height > 0 ? height - 2 : height, opacity: props.payload.opacity === 0.4 ? opacityValue : undefined, radius: (lastElementPos !== idx && stacked) || !isBarRounded ? squaredRadius : roundedRadius })));
                    }, stackId: stacked ? 'stacked' : undefined }, (isHorizontalLayout
                    ? { yAxisId: values.axis || 'left' }
                    : { xAxisId: values.axis || 'bottom' }), { stroke: hexColor(values.color || defaultColor), children: renderLabel === 'none' ? undefined : (jsxRuntime.jsx(recharts.LabelList
                    // @ts-expect-error - TS2769
                    , { 
                        // @ts-expect-error - TS2769
                        content: renderLabel === 'auto' ? renderDefaultLabel : renderCustomizedLabel, dataKey: values.id, position: isHorizontalLayout ? 'top' : 'right' })) }), values.id));
            }
            // Recharts doesn't recognize wrappers on their components, therefore, needs to be build within ChartGraph
            if (isLineElement) {
                let strokeDasharray;
                if (visualPatternSelected === 'visualPattern' && values.precision !== 'estimate') {
                    strokeDasharray = 0; // '0' is necessary to communicate in the payload
                }
                if (values.precision === 'estimate') {
                    strokeDasharray = '8 8';
                }
                const graphPoint = renderGraphPoint({
                    color: values.color || defaultColor,
                    active: false,
                });
                return (jsxRuntime.jsx(recharts.Line, Object.assign({ activeDot: false, dataKey: values.id, 
                    // @ts-expect-error - TS2769
                    dot: visualPatternSelected === 'visualPattern' ? graphPoint : false, isAnimationActive: false, legendType: "line", stroke: hexColor(values.color || defaultColor), 
                    // @ts-expect-error - TS2454
                    strokeDasharray: strokeDasharray, strokeWidth: values.precision === 'estimate' ? 2 : 3, type: values.precision === 'estimate' ? 'monotone' : undefined }, (isHorizontalLayout
                    ? { yAxisId: values.axis || 'left' }
                    : { xAxisId: values.axis || 'bottom' })), values.id));
            }
            return null;
        });
    }

    function renderReferenceAreas({ referenceAreas, }) {
        return referenceAreas.map((values) => (
        // Recharts doesn't recognize wrappers on their components, therefore, needs to be build within ChartGraph
        jsxRuntime.jsx(recharts.ReferenceArea, { isFront: true, shape: (props) => jsxRuntime.jsx(recharts.Rectangle, Object.assign({}, props, { fill: "url(#pattern-referencearea-01)" })), strokeOpacity: 0.3, x1: values.x1, x2: values.x2, y1: values.y1, y2: values.y2, yAxisId: values.yAxisId }, values.id)));
    }

    const useBuildCsvData = ({ transformedTabularData, isHorizontalLayout, }) => {
        const { tableSeriesText, tableXAxisText, tableYAxisText } = gestalt.useDefaultLabel('ChartGraph');
        const csvObj = react.useMemo(() => `${tableSeriesText},${isHorizontalLayout ? tableXAxisText : tableYAxisText},${isHorizontalLayout ? tableYAxisText : tableXAxisText}\n${transformedTabularData
        .map((x) => Object.values(x))
        .map((e) => e.join(','))
        .join('\n')}`, [tableSeriesText, tableXAxisText, tableYAxisText, transformedTabularData, isHorizontalLayout]);
        return csvObj;
    };
    const getCompareFn = ({ filterId, filterOrder, }) => function compareXDesc(a, b) {
        let aValue = a.xAxis;
        let bValue = b.xAxis;
        if (filterId === 'y') {
            aValue = a.yAxis;
            bValue = b.yAxis;
        }
        if (filterId === 'series') {
            aValue = a.series;
            bValue = b.series;
        }
        if (filterOrder === 'desc' ? aValue < bValue : aValue > bValue) {
            return -1;
        }
        if (filterOrder === 'desc' ? aValue > bValue : aValue < bValue) {
            return 1;
        }
        // a must be equal to b
        return 0;
    };
    const useTabularData = ({ data, filterId, filterOrder, labelMap, tickFormatter, isHorizontalLayout, }) => {
        const transformedTabularData = react.useMemo(() => data
            .reduce((accumulator, currentValue) => {
            const { name } = currentValue;
            const newValues = Object.entries(currentValue)
                .map((x) => {
                if (x[0] === 'name') {
                    return {};
                }
                return {
                    series: labelMap ? labelMap[x[0]] : x[0],
                    xAxis: labelMap && typeof name === 'string' ? labelMap[name] : name,
                    yAxis: x[1],
                };
            })
                .filter((x) => !!x.series);
            return [...accumulator, newValues];
        }, [])
            .flat(), [data, labelMap]);
        const sortedData = react.useMemo(() => transformedTabularData.sort(getCompareFn({ filterId, filterOrder })), [filterId, filterOrder, transformedTabularData]);
        const localizedData = react.useMemo(() => sortedData.map((item) => {
            const newObj = Object.assign({}, item);
            if ((tickFormatter === null || tickFormatter === void 0 ? void 0 : tickFormatter.timeseries) && isHorizontalLayout) {
                newObj.xAxis = tickFormatter.timeseries(item.xAxis);
            }
            if ((tickFormatter === null || tickFormatter === void 0 ? void 0 : tickFormatter.timeseries) && !isHorizontalLayout) {
                newObj.yAxis = tickFormatter.timeseries(item.yAxis);
            }
            return newObj;
        }), [isHorizontalLayout, sortedData, tickFormatter]);
        return localizedData;
    };

    function TabularDataModalFooter({ title, toggleTabularDataModal, isHorizontalLayout, transformedTabularData, }) {
        const { downloadCsvButtonText, cancelButtonText } = gestalt.useDefaultLabel('ChartGraph');
        const csvData = useBuildCsvData({
            transformedTabularData,
            isHorizontalLayout,
        });
        const encodedData = encodeURI(`data:text/csv;charset=utf-8,${csvData}`);
        return (jsxRuntime.jsx(gestalt.Flex, { justifyContent: "end", children: jsxRuntime.jsxs(gestalt.ButtonGroup, { children: [jsxRuntime.jsx(gestalt.Button, { color: "gray", onClick: toggleTabularDataModal, text: cancelButtonText }), jsxRuntime.jsx("a", { download: `${title.toLowerCase().replace(' ', '_')}.csv`, href: encodedData, children: jsxRuntime.jsx(gestalt.Button, { color: "red", iconEnd: "download", text: downloadCsvButtonText }) })] }) }));
    }

    function TabularDataModalHeading({ title, toggleTabularDataModal }) {
        const { accessibilityLabelDismissModal, tabularData } = gestalt.useDefaultLabel('ChartGraph');
        const deviceType = gestalt.useDeviceType();
        return (jsxRuntime.jsxs(gestalt.Flex, { direction: "column", children: [jsxRuntime.jsxs(gestalt.Flex, { justifyContent: "between", children: [jsxRuntime.jsx(gestalt.Heading, { accessibilityLevel: 1, size: "600", children: title }), deviceType !== 'mobile' ? (jsxRuntime.jsx(gestalt.IconButton, { accessibilityLabel: accessibilityLabelDismissModal, bgColor: "white", icon: "cancel", iconColor: "darkGray", onClick: toggleTabularDataModal, size: "sm" })) : null] }), jsxRuntime.jsx(gestalt.Text, { color: "subtle", size: "200", children: tabularData })] }));
    }

    function TabularDataModal$1({ title, isHorizontalLayout, transformedTabularData, onSortChange, sortOrder, sortCol, }) {
        const { tableSeriesText, tableXAxisText, tableYAxisText } = gestalt.useDefaultLabel('ChartGraph');
        return (jsxRuntime.jsxs(gestalt.Table, { accessibilityLabel: title, children: [jsxRuntime.jsx(gestalt.Table.Header, { children: jsxRuntime.jsxs(gestalt.Table.Row, { children: [jsxRuntime.jsx(gestalt.Table.SortableHeaderCell, { onSortChange: () => onSortChange('series'), sortOrder: sortOrder, status: sortCol === 'series' ? 'active' : 'inactive', children: jsxRuntime.jsx(gestalt.Text, { size: "200", weight: "bold", children: tableSeriesText }) }), jsxRuntime.jsx(gestalt.Table.SortableHeaderCell, { onSortChange: () => onSortChange('x'), sortOrder: sortOrder, status: sortCol === 'x' ? 'active' : 'inactive', children: jsxRuntime.jsx(gestalt.Text, { size: "200", weight: "bold", children: isHorizontalLayout ? tableXAxisText : tableYAxisText }) }), jsxRuntime.jsx(gestalt.Table.SortableHeaderCell, { onSortChange: () => onSortChange('y'), sortOrder: sortOrder, status: sortCol === 'y' ? 'active' : 'inactive', children: jsxRuntime.jsx(gestalt.Text, { size: "200", weight: "bold", children: isHorizontalLayout ? tableYAxisText : tableXAxisText }) })] }) }), jsxRuntime.jsx(gestalt.Table.Body, { children: transformedTabularData.map(({ series, xAxis, yAxis }) => (jsxRuntime.jsxs(gestalt.Table.Row, { children: [jsxRuntime.jsx(gestalt.Table.Cell, { children: jsxRuntime.jsx(gestalt.Text, { children: series }) }), jsxRuntime.jsx(gestalt.Table.Cell, { children: jsxRuntime.jsx(gestalt.Text, { size: "200", children: xAxis }) }), jsxRuntime.jsx(gestalt.Table.Cell, { children: jsxRuntime.jsx(gestalt.Text, { size: "200", children: yAxis }) })] }, `id-${series}-${xAxis}-${yAxis}`))) })] }));
    }

    function TabularDataModal({ title, toggleTabularDataModal, data, tickFormatter, labelMap, modalZIndex, isHorizontalLayout, }) {
        const { tabularData } = gestalt.useDefaultLabel('ChartGraph');
        const [sortOrder, setSortOrder] = react.useState('desc');
        const [sortCol, setSortCol] = react.useState(null);
        const transformedTabularData = useTabularData({
            data,
            filterId: sortCol,
            filterOrder: sortOrder,
            tickFormatter,
            labelMap,
            isHorizontalLayout,
        });
        const onSortChange = react.useCallback((value) => {
            if (sortCol !== value) {
                setSortCol(value);
                setSortOrder('desc');
            }
            else {
                setSortOrder((sortValue) => (sortValue === 'asc' ? 'desc' : 'asc'));
            }
        }, [sortCol]);
        return (jsxRuntime.jsx(gestalt.Layer, { zIndex: modalZIndex, children: jsxRuntime.jsx(gestalt.Modal, { accessibilityModalLabel: tabularData, align: "start", footer: jsxRuntime.jsx(TabularDataModalFooter, { isHorizontalLayout: isHorizontalLayout, title: title, toggleTabularDataModal: toggleTabularDataModal, transformedTabularData: transformedTabularData }), heading: jsxRuntime.jsx(TabularDataModalHeading, { title: title, toggleTabularDataModal: toggleTabularDataModal }), onDismiss: toggleTabularDataModal, size: "sm", children: jsxRuntime.jsx(TabularDataModal$1, { isHorizontalLayout: isHorizontalLayout, onSortChange: onSortChange, sortCol: sortCol, sortOrder: sortOrder, title: title, transformedTabularData: transformedTabularData }) }) }));
    }

    function useCustomTooltip({ isDarkMode, renderTooltip, }) {
        return react.useCallback(({ active, payload, label, }) => (jsxRuntime.jsx(gestalt.Box, { borderStyle: isDarkMode ? undefined : 'shadow', color: isDarkMode ? 'elevationFloating' : 'default', maxWidth: 300, padding: 4, rounding: 4, children: renderTooltip !== 'none' &&
                renderTooltip !== 'auto' &&
                (renderTooltip === null || renderTooltip === void 0 ? void 0 : renderTooltip({ active, payload, label })) })), [isDarkMode, renderTooltip]);
    }

    function useDefaultLegend({ isHorizontalBiaxialLayout, isVerticalBiaxialLayout, isRtl, height, labelMap, setLegendHeight, referenceAreaSummary, }) {
        return react.useCallback(({ payload }) => {
            const series = payload.map(({ payload: payloadData, }) => (jsxRuntime.jsxs(gestalt.Flex, { gap: { row: 2, column: 0 }, children: [jsxRuntime.jsx(LegendIcon, { payloadData: Object.assign(Object.assign({}, payloadData), { isLegend: true }) }), jsxRuntime.jsx(gestalt.Text, { size: "200", children: (labelMap === null || labelMap === void 0 ? void 0 : labelMap[payloadData.dataKey]) || payloadData.dataKey })] }, payloadData.dataKey)));
            const referenceAreas = (referenceAreaSummary === null || referenceAreaSummary === void 0 ? void 0 : referenceAreaSummary.map(({ label }) => (jsxRuntime.jsxs(gestalt.Flex, { gap: { row: 2, column: 0 }, children: [jsxRuntime.jsx(LegendIcon, { payloadData: { referenceArea: 'default', isLegend: true } }), jsxRuntime.jsx(gestalt.Text, { size: "200", children: label })] }, label)))) || [];
            const legendItemsArray = [...series, ...referenceAreas];
            if (isHorizontalBiaxialLayout) {
                return (jsxRuntime.jsx("div", { style: { direction: isRtl ? 'rtl' : 'ltr' }, children: jsxRuntime.jsx(gestalt.Box, { color: "transparent", marginBottom: 6, width: "100%", children: jsxRuntime.jsx(gestalt.Flex, { justifyContent: "between", children: legendItemsArray.slice(0, 2) }) }) }));
            }
            if (isVerticalBiaxialLayout) {
                return (jsxRuntime.jsx("div", { style: { direction: isRtl ? 'rtl' : 'ltr' }, children: jsxRuntime.jsx(gestalt.Box, { alignContent: "end", color: "transparent", dangerouslySetInlineStyle: { __style: { top: '-15px' } }, display: "flex", height: height, position: "absolute", children: jsxRuntime.jsx(gestalt.Flex, { direction: "column", justifyContent: "between", children: legendItemsArray.slice(0, 2) }) }) }));
            }
            return (jsxRuntime.jsx("div", { style: { direction: isRtl ? 'rtl' : 'ltr' }, children: jsxRuntime.jsx(gestalt.Box, { ref: (ref) => {
                        if (ref)
                            setLegendHeight(ref.getBoundingClientRect().height);
                    }, color: "transparent", width: "100%", children: jsxRuntime.jsx(gestalt.Flex, { gap: { row: 4, column: 0 }, wrap: true, children: legendItemsArray }) }) }));
        }, [
            isHorizontalBiaxialLayout,
            isVerticalBiaxialLayout,
            isRtl,
            height,
            labelMap,
            setLegendHeight,
            referenceAreaSummary,
        ]);
    }

    function useDefaultTooltip({ isDarkMode, labelMap, isTimeSeries, isRtl, tickFormatter, }) {
        return react.useCallback(({ active, payload, label }) => (jsxRuntime.jsx("div", { style: { direction: isRtl ? 'rtl' : 'ltr' }, children: jsxRuntime.jsx(gestalt.Box, { borderStyle: isDarkMode ? undefined : 'shadow', color: isDarkMode ? 'elevationFloating' : 'default', maxWidth: 300, padding: 2, rounding: 4, children: active && Array.isArray(payload) ? (jsxRuntime.jsxs(gestalt.Flex, { direction: "column", gap: 2, children: [jsxRuntime.jsx(gestalt.Flex.Item, { children: payload.map((payloadData) => (jsxRuntime.jsxs(gestalt.Flex, { alignItems: "center", gap: 2, children: [jsxRuntime.jsx(LegendIcon, { payloadData: payloadData }), jsxRuntime.jsx(gestalt.Flex.Item, { flex: "grow", children: jsxRuntime.jsx(gestalt.Text, { size: "100", children: (labelMap === null || labelMap === void 0 ? void 0 : labelMap[payloadData.dataKey]) || payloadData.name }) }), jsxRuntime.jsx(gestalt.Text, { size: "200", weight: "bold", children: payloadData.value })] }, payloadData.name))) }), jsxRuntime.jsxs(gestalt.Text, { color: "subtle", size: "100", children: [isTimeSeries && typeof label === 'number' && (tickFormatter === null || tickFormatter === void 0 ? void 0 : tickFormatter.timeseries)
                                    ? tickFormatter.timeseries(label)
                                    : null, !isTimeSeries ? (typeof label === 'string' && (labelMap === null || labelMap === void 0 ? void 0 : labelMap[label])) || label : null] })] })) : null }) })), [isDarkMode, labelMap, isTimeSeries, tickFormatter, isRtl]);
    }

    /**
     * [ChartGraph](https://gestalt.pinterest.systems/web/chartgraph) is used for displaying various types of graphs plotted on an x and y axis. It makes it easier to identify and understand patterns over time across different categories, enabling people to make informed decisions quickly.
     * ![ChartGraph light mode](https://raw.githubusercontent.com/pinterest/gestalt/master/playwright/visual-test/ChartGraph.spec.ts-snapshots/ChartGraph-chromium-darwin.png)
     * ![ChartGraph dark mode](https://raw.githubusercontent.com/pinterest/gestalt/master/playwright/visual-test/ChartGraph-dark.spec.ts-snapshots/ChartGraph-dark-chromium-darwin.png)
     */
    function ChartGraph({ accessibilityLabel, visualPatternSelected, data, description, initialTicks = 'auto', range = [0, 'auto'], helpButton, elements, layout: externalLayout = 'vertical', labelMap, legend = 'auto', modalZIndex, onVisualPatternChange, stacked, tickFormatter, children, titleDisplay = 'visible', title, type = 'bar', referenceAreas = [], renderTooltip = 'auto', renderLabel = 'none', }) {
        // CONSTANTS
        const SMALL_BREAKPOINT = 576;
        const TICK_SPACE = 48;
        const LAYOUT_MAP = {
            horizontal: 'vertical',
            vertical: 'horizontal',
            horizontalBiaxial: 'verticalBiaxial',
            verticalBiaxial: 'horizontalBiaxial',
        };
        // STATE
        const [chartHeight, setChartHeight] = react.useState(0);
        const [chartWidth, setChartWidth] = react.useState(0);
        const [showTabularDataModal, setShowTabularDataModal] = react.useState(false);
        // We need to know the legend height, because the ResponsiveContainer includes the legend within the provided height
        const [legendHeight, setLegendHeight] = react.useState(legend === 'none' ? 0 : 20);
        const [internalHeight, setInternalHeight] = react.useState(0);
        // HOOKS
        const hexColor = useHexColor();
        const patterns = usePatterns();
        const { colorSchemeName } = gestalt.useColorScheme();
        const { accessibilityLabelPrefixText } = gestalt.useDefaultLabel('ChartGraph');
        // ASSERTIONS
        const isDarkMode = colorSchemeName === 'darkMode';
        // This is needed to keep the layout in sync with Recharts where vertical/horizontal is inversed to our ChartGraph API.
        // Internally we match Recharts for easier development and comoprehension of Recharts docs
        const layout = LAYOUT_MAP[externalLayout];
        const isRtl = typeof document === 'undefined' ? false : (document === null || document === void 0 ? void 0 : document.dir) === 'rtl';
        const isVerticalLayout = ['vertical', 'verticalBiaxial'].includes(layout);
        const isHorizontalLayout = ['horizontal', 'horizontalBiaxial'].includes(layout);
        const isVerticalBiaxialLayout = layout === 'verticalBiaxial';
        const isHorizontalBiaxialLayout = layout === 'horizontalBiaxial';
        const isBar = type === 'bar';
        const isLine = type === 'line';
        const isCombo = type === 'combo';
        const isTimeSeries = (tickFormatter === null || tickFormatter === void 0 ? void 0 : tickFormatter.timeseries) !== undefined;
        const threeTicksDimension = 3 * TICK_SPACE;
        const fiveTicksDimension = 5 * TICK_SPACE;
        // We need a "true" to initialize with 5 ticks except when initialTicks === 3, then we need 3 ticks.
        const initializer = initialTicks === 'auto';
        // If chartWidth ===  0, we want to use the initial values to prevent chart fickering when width is calculated
        const isAboveBreakpoint = chartWidth ? chartWidth >= SMALL_BREAKPOINT : initializer;
        const fixChartDimension = isAboveBreakpoint ? fiveTicksDimension : threeTicksDimension;
        const tickCount = isAboveBreakpoint ? 5 : 3;
        const horizontalMargin = isHorizontalBiaxialLayout ? 20 : 10;
        const verticalMargin = 5;
        // This is a rough estimate of when bars get to thin to be rounded. It's impossible to calculate from the bar component itself as we cannot  access the ref or use wrappers on Recharts component.
        const individualBarWidthEstimate = (isHorizontalLayout ? chartWidth : chartHeight - legendHeight) /
            (2 * data.length) /
            elements.length -
            (isHorizontalLayout ? horizontalMargin : verticalMargin);
        react.useEffect(() => {
            const responsiveHeight = isHorizontalLayout
                ? fixChartDimension + legendHeight
                : fiveTicksDimension;
            setInternalHeight(responsiveHeight);
        }, [fixChartDimension, legendHeight, fiveTicksDimension, isHorizontalLayout]);
        // HELPERS
        const toggleTabularDataModal = react.useCallback(() => setShowTabularDataModal((value) => !value), []);
        // CONDITIONAL VARIABLES
        let legendVerticalAlign = 'bottom';
        let legendAlign = 'left';
        if (isVerticalBiaxialLayout) {
            legendVerticalAlign = 'top';
            legendAlign = 'right';
        }
        let ChartType = recharts.ComposedChart;
        if (isBar) {
            ChartType = recharts.BarChart;
        }
        if (isLine) {
            ChartType = recharts.LineChart;
        }
        // SUBCOMPONENTS
        const chartElements = react.useMemo(() => renderElements({
            elements,
            stacked,
            hexColor,
            layout,
            visualPatternSelected,
            isHorizontalLayout,
            // Interim true, until we have number
            isBarRounded: Math.sign(individualBarWidthEstimate) === -1 ? true : individualBarWidthEstimate > 10,
            isDarkMode,
            renderLabel,
        }), [
            elements,
            hexColor,
            stacked,
            layout,
            visualPatternSelected,
            isHorizontalLayout,
            individualBarWidthEstimate,
            isDarkMode,
            renderLabel,
        ]);
        const referenceAreasElements = react.useMemo(() => renderReferenceAreas({ referenceAreas }), [referenceAreas]);
        const axisElements = react.useMemo(() => renderAxis({
            isHorizontalLayout,
            isHorizontalBiaxialLayout,
            isVerticalLayout,
            isTimeSeries,
            isVerticalBiaxialLayout,
            range,
            tickFormatter,
            labelMap,
            tickCount,
        }), [
            isHorizontalLayout,
            isHorizontalBiaxialLayout,
            isVerticalLayout,
            isTimeSeries,
            isVerticalBiaxialLayout,
            range,
            tickFormatter,
            labelMap,
            tickCount,
        ]);
        const referenceAreaSummary = react.useMemo(() => referenceAreas
            ? referenceAreas.map(({ label, style }) => ({
                label,
                style,
            }))
            : null, [referenceAreas]);
        const customTooltip = useCustomTooltip({
            isDarkMode,
            renderTooltip,
        });
        const defaultTooltip = useDefaultTooltip({
            isDarkMode,
            isRtl,
            labelMap,
            tickFormatter,
            isTimeSeries,
        });
        const defaultLegend = useDefaultLegend({
            isHorizontalBiaxialLayout,
            isVerticalBiaxialLayout,
            isRtl,
            height: chartHeight,
            labelMap,
            setLegendHeight,
            referenceAreaSummary,
        });
        return (jsxRuntime.jsxs(ChartProvider, { decal: visualPatternSelected, children: [jsxRuntime.jsxs(gestalt.Box, { color: "default", direction: "column", display: "flex", padding: 4, width: isHorizontalLayout ? '100%' : undefined, children: [jsxRuntime.jsx(Header, { description: description, helpButton: helpButton, onVisualPatternChange: onVisualPatternChange, readyToRender: chartWidth > 0, showTabularData: showTabularDataModal, title: title, titleDisplay: titleDisplay, toggleTabularDataModal: toggleTabularDataModal }), children ? (jsxRuntime.jsx(gestalt.Box, { marginBottom: 4, children: jsxRuntime.jsx(gestalt.Flex, { gap: 2, children: children }) })) : null, jsxRuntime.jsx("div", { style: { direction: 'ltr' }, children: jsxRuntime.jsx(gestalt.Box, { height: "100%", maxWidth: 960, width: "100%", children: jsxRuntime.jsx(recharts.ResponsiveContainer, { debounce: 150, height: internalHeight, minHeight: internalHeight, minWidth: "100%", onResize: (width, height) => {
                                        setChartHeight(height);
                                        setChartWidth(width);
                                    }, width: "100%", children: jsxRuntime.jsxs(ChartType, Object.assign({ title: `${accessibilityLabelPrefixText}. ${accessibilityLabel}` }, (isBar || isCombo ? { barCategoryGap: '25%' } : {}), { 
                                        // @ts-expect-error - TS4104 - The type 'readonly { [key: string]: number; name: string | number; }[]' is 'readonly' and cannot be assigned to the mutable type 'any[]'.
                                        data: data, layout: isVerticalLayout ? 'vertical' : 'horizontal', margin: {
                                            top: 10,
                                            right: 5,
                                            bottom: isVerticalBiaxialLayout ? 20 : 10,
                                            left: 5,
                                        }, children: [patterns, jsxRuntime.jsx(recharts.CartesianGrid, { horizontal: isVerticalLayout ? false : undefined, stroke: TOKEN_COLOR_BORDER_CONTAINER, vertical: isVerticalLayout ? undefined : false }), axisElements, renderTooltip === 'none' ? (jsxRuntime.jsx(recharts.Tooltip, { content: jsxRuntime.jsx(EmptyBox, {}), isAnimationActive: false })) : (jsxRuntime.jsx(recharts.Tooltip
                                            // @ts-expect-error - TS2769 - No overload matches this call.
                                            , { 
                                                // @ts-expect-error - TS2769 - No overload matches this call.
                                                content: renderTooltip === 'auto' ? defaultTooltip : customTooltip, cursor: { fill: `rgb(0 0 0 / ${TOKEN_OPACITY_100}` }, isAnimationActive: false })), jsxRuntime.jsx(recharts.Legend, { align: legendAlign, content: legend === 'auto' || isVerticalBiaxialLayout || isHorizontalBiaxialLayout ? (defaultLegend) : (jsxRuntime.jsx(EmptyBox, {})), iconSize: 16, iconType: "square", verticalAlign: legendVerticalAlign }), referenceAreas && referenceAreasElements, chartElements] })) }) }) })] }), showTabularDataModal ? (jsxRuntime.jsx(TabularDataModal, { data: data, isHorizontalLayout: isHorizontalLayout, labelMap: labelMap, modalZIndex: modalZIndex, tickFormatter: tickFormatter, title: title, toggleTabularDataModal: toggleTabularDataModal })) : null] }));
    }
    ChartGraph.LegendIcon = LegendIcon;
    ChartGraph.Label = BarLabel;
    ChartGraph.displayName = 'ChartGraph';

    exports.ChartGraph = ChartGraph;

    Object.defineProperty(exports, '__esModule', { value: true });

}));
//# sourceMappingURL=gestalt-charts.js.map
