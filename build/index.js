/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/classnames/index.js":
/*!******************************************!*\
  !*** ./node_modules/classnames/index.js ***!
  \******************************************/
/***/ ((module, exports) => {

var __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/
/* global define */

(function () {
	'use strict';

	var hasOwn = {}.hasOwnProperty;

	function classNames () {
		var classes = '';

		for (var i = 0; i < arguments.length; i++) {
			var arg = arguments[i];
			if (arg) {
				classes = appendClass(classes, parseValue(arg));
			}
		}

		return classes;
	}

	function parseValue (arg) {
		if (typeof arg === 'string' || typeof arg === 'number') {
			return arg;
		}

		if (typeof arg !== 'object') {
			return '';
		}

		if (Array.isArray(arg)) {
			return classNames.apply(null, arg);
		}

		if (arg.toString !== Object.prototype.toString && !arg.toString.toString().includes('[native code]')) {
			return arg.toString();
		}

		var classes = '';

		for (var key in arg) {
			if (hasOwn.call(arg, key) && arg[key]) {
				classes = appendClass(classes, key);
			}
		}

		return classes;
	}

	function appendClass (value, newClass) {
		if (!newClass) {
			return value;
		}
	
		if (value) {
			return value + ' ' + newClass;
		}
	
		return value + newClass;
	}

	if ( true && module.exports) {
		classNames.default = classNames;
		module.exports = classNames;
	} else if (true) {
		// register as 'classnames', consistent with npm package name
		!(__WEBPACK_AMD_DEFINE_ARRAY__ = [], __WEBPACK_AMD_DEFINE_RESULT__ = (function () {
			return classNames;
		}).apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__),
		__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
	} else // removed by dead control flow
{}
}());


/***/ }),

/***/ "./src/controls/dimension-control.js":
/*!*******************************************!*\
  !*** ./src/controls/dimension-control.js ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ DimensionControl)
/* harmony export */ });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__);
/**
 * A slightly modified version of the HeightControl component in Gutenberg.
 * https://github.com/WordPress/gutenberg/blob/trunk/packages/block-editor/src/components/height-control/index.js
 */

/**
 * External dependencies
 */


/**
 * WordPress dependencies
 */





function DimensionControl({
  onChange,
  label,
  units,
  value,
  max = 100,
  min = 0,
  step = 1
}) {
  const customRangeValue = parseFloat(value);
  const themeJsonUnits = (0,_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_4__.useSettings)("spacing.units")[0];
  let defaultUnits;
  if (units && themeJsonUnits) {
    defaultUnits = (0,lodash__WEBPACK_IMPORTED_MODULE_0__.intersection)(units, themeJsonUnits);
  } else {
    defaultUnits = units || themeJsonUnits;
  }
  const availableUnits = (0,_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalUseCustomUnits)({
    availableUnits: defaultUnits || ["%", "px", "em", "rem", "vh", "vw"]
  });
  const selectedUnit = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useMemo)(() => (0,_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalParseQuantityAndUnitFromRawValue)(value), [value])[1] || availableUnits[0]?.value || "px";
  const handleSliderChange = next => {
    onChange([next, selectedUnit].join(""));
  };
  const handleChange = unitValue => {
    // Prevent the unit from getting returned if there is no actual value set.
    const [newValue, newUnit] = (0,_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalParseQuantityAndUnitFromRawValue)(unitValue); // eslint-disable-line
    if (newValue) {
      onChange(unitValue);
    }
  };
  const handleUnitChange = newUnit => {
    // Attempt to smooth over differences between currentUnit and newUnit.
    // This should slightly improve the experience of switching between unit types.
    const [currentValue, currentUnit] = (0,_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalParseQuantityAndUnitFromRawValue)(value);
    if (["em", "rem"].includes(newUnit) && currentUnit === "px") {
      // Convert pixel value to an approximate of the new unit, assuming a root size of 16px.
      onChange((currentValue / 16).toFixed(2) + newUnit);
    } else if (["em", "rem"].includes(currentUnit) && newUnit === "px") {
      // Convert to pixel value assuming a root size of 16px.
      onChange(Math.round(currentValue * 16) + newUnit);
    } else if (["vh", "vw", "%"].includes(newUnit) && currentValue > 100) {
      // When converting to `vh`, `vw`, or `%` units, cap the new value at 100.
      onChange(100 + newUnit);
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("fieldset", {
    className: "components-dimension-control",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.BaseControl.VisualLabel, {
      as: "legend",
      children: label || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Dimension", "icon-block")
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Flex, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.FlexItem, {
        isBlock: true,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalUnitControl, {
          value: value,
          units: availableUnits,
          onChange: handleChange,
          onUnitChange: handleUnitChange,
          min: min,
          size: "__unstable-large"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.FlexItem, {
        isBlock: true,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalSpacer, {
          marginX: 2,
          marginBottom: 0,
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.RangeControl, {
            value: customRangeValue,
            min: min,
            max: max,
            step: step,
            withInputField: false,
            onChange: handleSliderChange,
            __nextHasNoMarginBottom: true
          })
        })
      })]
    })]
  });
}

/***/ }),

/***/ "./src/controls/inverted-radius-controls.js":
/*!**************************************************!*\
  !*** ./src/controls/inverted-radius-controls.js ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _dimension_control__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./dimension-control */ "./src/controls/dimension-control.js");
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils/icons */ "./src/utils/icons.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);
/**
 * WordPress dependencies
 */



/**
 * Internal dependencies
 */




/**
 * Inverted Radius Controls Component
 *
 * @param {Object} props Component props
 * @param {Object} props.attributes Block attributes
 * @param {Function} props.setAttributes Function to update attributes
 * @returns {JSX.Element} Inverted radius controls
 */

const InvertedRadiusControls = ({
  attributes,
  setAttributes,
  clientId
}) => {
  const {
    invertedRadiusShapeType,
    invertedRadiusSize,
    invertedRadiusX,
    invertedRadiusY
  } = attributes;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.__experimentalToolsPanelItem, {
    hasValue: () => !!invertedRadiusShapeType,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Inverted Radius", "inverted-radius"),
    onDeselect: () => setAttributes({
      invertedRadiusShapeType: undefined,
      invertedRadiusSize: undefined,
      invertedRadiusX: undefined,
      invertedRadiusY: undefined
    }),
    resetAllFilter: () => ({
      invertedRadiusShapeType: undefined,
      invertedRadiusSize: undefined,
      invertedRadiusX: undefined,
      invertedRadiusY: undefined
    }),
    onSelect: () => setAttributes({
      invertedRadiusShapeType: "top-right",
      invertedRadiusSize: "30px",
      invertedRadiusX: "30px",
      invertedRadiusY: "30px"
    }),
    panelId: clientId,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.__experimentalToggleGroupControl, {
      label: "Shape Type",
      value: invertedRadiusShapeType,
      onChange: value => setAttributes({
        invertedRadiusShapeType: value
      }),
      isBlock: true,
      __nextHasNoMarginBottom: true,
      __next40pxDefaultSize: true,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.__experimentalToggleGroupControlOptionIcon, {
        icon: _utils_icons__WEBPACK_IMPORTED_MODULE_3__.TopLeft,
        value: "top-left",
        label: "Top left"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.__experimentalToggleGroupControlOptionIcon, {
        icon: _utils_icons__WEBPACK_IMPORTED_MODULE_3__.TopRight,
        value: "top-right",
        label: "Top right"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.__experimentalToggleGroupControlOptionIcon, {
        icon: _utils_icons__WEBPACK_IMPORTED_MODULE_3__.BottomRight,
        value: "bottom-right",
        label: "Bottom right"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.__experimentalToggleGroupControlOptionIcon, {
        icon: _utils_icons__WEBPACK_IMPORTED_MODULE_3__.BottomLeft,
        value: "bottom-left",
        label: "Bottom left"
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Flex, {
      style: {
        marginBottom: "16px",
        marginTop: "16px"
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.FlexItem, {
        isBlock: true,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.__experimentalUnitControl, {
          label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("X Offset", "inverted-radius"),
          units: [{
            label: "px",
            value: "px"
          }, {
            label: "em",
            value: "em"
          }, {
            label: "rem",
            value: "rem"
          }, {
            label: "vw",
            value: "vw"
          }],
          value: invertedRadiusX,
          onChange: value => setAttributes({
            invertedRadiusX: value
          }),
          max: 1000,
          min: 1,
          size: "__unstable-large"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.FlexItem, {
        isBlock: true,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.__experimentalUnitControl, {
          label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Y Offset", "inverted-radius"),
          units: [{
            label: "px",
            value: "px"
          }, {
            label: "em",
            value: "em"
          }, {
            label: "rem",
            value: "rem"
          }, {
            label: "vh",
            value: "vh"
          }],
          value: invertedRadiusY,
          onChange: value => setAttributes({
            invertedRadiusY: value
          }),
          max: 1000,
          min: 1,
          size: "__unstable-large"
        })
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_dimension_control__WEBPACK_IMPORTED_MODULE_2__["default"], {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Inner Curve", "inverted-radius"),
      value: invertedRadiusSize,
      onChange: value => setAttributes({
        invertedRadiusSize: value
      }),
      max: 100,
      min: 1
    })]
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (InvertedRadiusControls);

/***/ }),

/***/ "./src/utils/generate-mask.js":
/*!************************************!*\
  !*** ./src/utils/generate-mask.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   generateMask: () => (/* binding */ generateMask)
/* harmony export */ });
/**
 * Generate mask based on inverted radius shape type
 *
 * @param {string} shapeType - The shape type (top-left, top-right, bottom-right, bottom-left)
 * @param {string} r - Border radius
 * @param {string} s - Inverted radius size
 * @param {string} x - Horizontal offset
 * @param {string} y - Vertical offset
 * @returns {string} CSS mask property
 */
const generateMask = (shapeType, r, s, x, y) => {
  const d = `calc(${s} + ${r})`;
  const m = `/calc(2 * ${r}) calc(2 * ${r}) radial-gradient(#000 70%, #0000 72%)`;
  switch (shapeType) {
    case "top-left":
      const gTopLeft = `conic-gradient(at ${r} ${r}, #000 75%, #0000 0)`;
      return [`calc(${d} + ${x}) 0 ${m}`, `0 calc(${d} + ${y}) ${m}`, `radial-gradient(${s} at 0 0, #0000 99%, #000 calc(100% + 1px)) calc(${r} + ${x}) calc(${r} + ${y})`, `${gTopLeft} calc(${d} + ${x}) 0`, `${gTopLeft} 0 calc(${d} + ${y})`].join(", ");
    case "top-right":
      const gTopRight = `conic-gradient(at calc(100% - ${r}) ${r}, #0000 25%, #000 0)`;
      return [`calc(100% - ${d} - ${x}) 0 ${m}`, `100% calc(${d} + ${y}) ${m}`, `radial-gradient(${s} at 100% 0, #0000 99%, #000 calc(100% + 1px)) calc(-1 * ${r} - ${x}) calc(${r} + ${y})`, `${gTopRight} calc(-1 * ${d} - ${x}) 0`, `${gTopRight} 0 calc(${d} + ${y})`].join(", ");
    case "bottom-right":
      const gBottomRight = `conic-gradient(from 90deg at calc(100% - ${r}) calc(100% - ${r}), #0000 25%, #000 0)`;
      return [`calc(100% - ${d} - ${x}) 100% ${m}`, `100% calc(100% - ${d} - ${y}) ${m}`, `radial-gradient(${s} at 100% 100%, #0000 99%, #000 calc(100% + 1px)) calc(-1 * ${r} - ${x}) calc(-1 * ${r} - ${y})`, `${gBottomRight} calc(-1 * ${d} - ${x}) 0`, `${gBottomRight} 0 calc(-1 * ${d} - ${y})`].join(", ");
    case "bottom-left":
      const gBottomLeft = `conic-gradient(from 180deg at ${r} calc(100% - ${r}), #0000 25%, #000 0)`;
      return [`calc(${d} + ${x}) 100% ${m}`, `0 calc(100% - ${d} - ${y}) ${m}`, `radial-gradient(${s} at 0 100%, #0000 99%, #000 calc(100% + 1px)) calc(${r} + ${x}) calc(-1 * ${r} - ${y})`, `${gBottomLeft} calc(${d} + ${x}) 0`, `${gBottomLeft} 0 calc(-1 * ${d} - ${y})`].join(", ");
    default:
      // Default to top-right for backward compatibility
      const gDefault = `conic-gradient(at calc(100% - ${r}) ${r}, #0000 25%, #000 0)`;
      return [`calc(100% - ${d} - ${x}) 0 ${m}`, `100% calc(${d} + ${y}) ${m}`, `radial-gradient(${s} at 100% 0, #0000 99%, #000 calc(100% + 1px)) calc(-1 * ${r} - ${x}) calc(${r} + ${y})`, `${gDefault} calc(-1 * ${d} - ${x}) 0`, `${gDefault} 0 calc(${d} + ${y})`].join(", ");
  }
};

/***/ }),

/***/ "./src/utils/icons.js":
/*!****************************!*\
  !*** ./src/utils/icons.js ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BottomLeft: () => (/* binding */ BottomLeft),
/* harmony export */   BottomRight: () => (/* binding */ BottomRight),
/* harmony export */   TopLeft: () => (/* binding */ TopLeft),
/* harmony export */   TopRight: () => (/* binding */ TopRight)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);

const TopLeft = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", {
  width: "24",
  height: "24",
  viewBox: "0 0 24 24",
  xmlns: "http://www.w3.org/2000/svg",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
    d: "M19 21C19.55 21 20.0208 20.8042 20.4125 20.4125C20.8042 20.0208 21 19.55 21 19V5C21 4.45 20.8042 3.97917 20.4125 3.5875C20.0208 3.19583 19.55 3 19 3H11C10.4477 3 10 3.44772 10 4V6C10 8 9 9 7 9H4C3.44772 9 3 9.44772 3 10V19C3 19.55 3.19583 20.0208 3.5875 20.4125C3.97917 20.8042 4.45 21 5 21H19Z"
  })
});
const TopRight = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", {
  width: "24",
  height: "24",
  viewBox: "0 0 24 24",
  xmlns: "http://www.w3.org/2000/svg",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
    d: "M5 21C4.45 21 3.97917 20.8042 3.5875 20.4125C3.19583 20.0208 3 19.55 3 19V5C3 4.45 3.19583 3.97917 3.5875 3.5875C3.97917 3.19583 4.45 3 5 3H13C13.5523 3 14 3.44772 14 4V6C14 8 15 9 17 9H20C20.5523 9 21 9.44772 21 10V19C21 19.55 20.8042 20.0208 20.4125 20.4125C20.0208 20.8042 19.55 21 19 21H5Z"
  })
});
const BottomRight = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", {
  width: "24",
  height: "24",
  viewBox: "0 0 24 24",
  xmlns: "http://www.w3.org/2000/svg",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
    d: "M5 3C4.45 3 3.97917 3.19583 3.5875 3.5875C3.19583 3.97917 3 4.45 3 5V19C3 19.55 3.19583 20.0208 3.5875 20.4125C3.97917 20.8042 4.45 21 5 21H13C13.5523 21 14 20.5523 14 20V18C14 16 15 15 17 15H20C20.5523 15 21 14.5523 21 14V5C21 4.45 20.8042 3.97917 20.4125 3.5875C20.0208 3.19583 19.55 3 19 3H5Z"
  })
});
const BottomLeft = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", {
  width: "24",
  height: "24",
  viewBox: "0 0 24 24",
  xmlns: "http://www.w3.org/2000/svg",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
    d: "M19 3C19.55 3 20.0208 3.19583 20.4125 3.5875C20.8042 3.97917 21 4.45 21 5V19C21 19.55 20.8042 20.0208 20.4125 20.4125C20.0208 20.8042 19.55 21 19 21H11C10.4477 21 10 20.5523 10 20V18C10 16 9 15 7 15H4C3.44772 15 3 14.5523 3 14V5C3 4.45 3.19583 3.97917 3.5875 3.5875C3.97917 3.19583 4.45 3 5 3H19Z"
  })
});

/***/ }),

/***/ "@wordpress/block-editor":
/*!*************************************!*\
  !*** external ["wp","blockEditor"] ***!
  \*************************************/
/***/ ((module) => {

"use strict";
module.exports = window["wp"]["blockEditor"];

/***/ }),

/***/ "@wordpress/blocks":
/*!********************************!*\
  !*** external ["wp","blocks"] ***!
  \********************************/
/***/ ((module) => {

"use strict";
module.exports = window["wp"]["blocks"];

/***/ }),

/***/ "@wordpress/components":
/*!************************************!*\
  !*** external ["wp","components"] ***!
  \************************************/
/***/ ((module) => {

"use strict";
module.exports = window["wp"]["components"];

/***/ }),

/***/ "@wordpress/compose":
/*!*********************************!*\
  !*** external ["wp","compose"] ***!
  \*********************************/
/***/ ((module) => {

"use strict";
module.exports = window["wp"]["compose"];

/***/ }),

/***/ "@wordpress/element":
/*!*********************************!*\
  !*** external ["wp","element"] ***!
  \*********************************/
/***/ ((module) => {

"use strict";
module.exports = window["wp"]["element"];

/***/ }),

/***/ "@wordpress/hooks":
/*!*******************************!*\
  !*** external ["wp","hooks"] ***!
  \*******************************/
/***/ ((module) => {

"use strict";
module.exports = window["wp"]["hooks"];

/***/ }),

/***/ "@wordpress/i18n":
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
/***/ ((module) => {

"use strict";
module.exports = window["wp"]["i18n"];

/***/ }),

/***/ "lodash":
/*!*************************!*\
  !*** external "lodash" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = window["lodash"];

/***/ }),

/***/ "react/jsx-runtime":
/*!**********************************!*\
  !*** external "ReactJSXRuntime" ***!
  \**********************************/
/***/ ((module) => {

"use strict";
module.exports = window["ReactJSXRuntime"];

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @wordpress/compose */ "@wordpress/compose");
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_wordpress_compose__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _controls_inverted_radius_controls__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./controls/inverted-radius-controls */ "./src/controls/inverted-radius-controls.js");
/* harmony import */ var _utils_generate_mask__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./utils/generate-mask */ "./src/utils/generate-mask.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__);
/**
 * External dependencies
 */


/**
 * WordPress dependencies
 */






/**
 * Internal dependencies
 */


/*
 * Add inverted radius attributes to blocks that support shadow.
 *
 * @param {object} settings block settings
 * @param {string} name block name
 * @returns {object} modified settings
 */

(0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_2__.addFilter)("blocks.registerBlockType", "inverted-radius/add-attributes", function (settings, name) {
  // Checks if the block supports shadow.
  const hasShadowSupport = () => {
    const shadowSupport = (0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__.getBlockSupport)(settings, "shadow");
    return shadowSupport !== false;
  };
  if (!hasShadowSupport()) {
    return settings;
  }

  // Add the inverted radius attributes.
  return {
    ...settings,
    attributes: {
      ...settings.attributes,
      invertedRadiusShapeType: {
        type: "string"
      },
      invertedRadiusSize: {
        type: "string"
      },
      invertedRadiusX: {
        type: "string"
      },
      invertedRadiusY: {
        type: "string"
      }
    }
  };
});

/**
 * Add the edit component to the block.
 * This is the component that will be rendered in the editor.
 * It will be rendered after the original block edit component.
 *
 * @param {function} BlockEdit Original component
 * @returns {function} Wrapped component
 *
 * @see https://developer.wordpress.org/block-editor/developers/filters/block-filters/#editor-blockedit
 */
(0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_2__.addFilter)("editor.BlockEdit", "inverted-radius/add-inspector-controls", (0,_wordpress_compose__WEBPACK_IMPORTED_MODULE_5__.createHigherOrderComponent)(BlockEdit => {
  return props => {
    const {
      name,
      attributes,
      setAttributes,
      clientId
    } = props;

    // Check if block is supported
    const isSupportedBlock = () => {
      return ["core/group", "core/cover", "core/image"].includes(name);
    };
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(BlockEdit, {
        ...props
      }), isSupportedBlock() && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_4__.InspectorControls, {
        group: "border",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_controls_inverted_radius_controls__WEBPACK_IMPORTED_MODULE_6__["default"], {
          attributes: attributes,
          setAttributes: setAttributes,
          clientId: clientId
        })
      })]
    });
  };
}));

/**
 * Add inline style & classes in the Editor.
 *
 * @param {Object} BlockListBlock
 */
(0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_2__.addFilter)("editor.BlockListBlock", "inverted-radius/add-styles", (0,_wordpress_compose__WEBPACK_IMPORTED_MODULE_5__.createHigherOrderComponent)(BlockListBlock => {
  return props => {
    const {
      name,
      attributes
    } = props;

    // Check if block is supported
    const isSupportedBlock = () => {
      return ["core/group", "core/cover", "core/image"].includes(name);
    };

    // Only apply to supported blocks
    if (!isSupportedBlock()) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(BlockListBlock, {
        ...props
      });
    }
    const {
      invertedRadiusShapeType,
      invertedRadiusSize,
      invertedRadiusX,
      invertedRadiusY
    } = attributes;

    // Only apply styles if inverted radius is set
    if (!invertedRadiusShapeType) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(BlockListBlock, {
        ...props
      });
    }

    // Define classes
    const classes = classnames__WEBPACK_IMPORTED_MODULE_0___default()(props?.className, {
      "has-inverted-radius": invertedRadiusShapeType
    });

    // Calculate mask property using the shape type
    const r = attributes?.style?.border?.radius || "20px";
    const s = invertedRadiusSize || "30px";
    const x = invertedRadiusX || "20px";
    const y = invertedRadiusY || "10px";
    const mask = (0,_utils_generate_mask__WEBPACK_IMPORTED_MODULE_7__.generateMask)(invertedRadiusShapeType, r, s, x, y);

    // Define inline style
    const inlineStyle = {
      "--mask": mask
    };
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(BlockListBlock, {
      ...props,
      wrapperProps: {
        style: {
          ...props.wrapperProps?.style,
          ...inlineStyle
        }
      },
      className: classes
    });
  };
}));

/**
 * Add inline style & classes on the Frontend.
 *
 * @param {Object} props Block props
 * @param {Object} blockType Block type
 * @param {Object} attributes Block attributes
 */
(0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_2__.addFilter)("blocks.getSaveContent.extraProps", "inverted-radius/add-frontend-styles", (props, blockType, attributes) => {
  const {
    invertedRadiusShapeType,
    invertedRadiusSize,
    invertedRadiusX,
    invertedRadiusY
  } = attributes;

  // Only apply if inverted radius is set
  if (!invertedRadiusShapeType) {
    return props;
  }

  // Define classes
  const classes = classnames__WEBPACK_IMPORTED_MODULE_0___default()(props?.className, {
    "has-inverted-radius": invertedRadiusShapeType
  });

  // Calculate mask property using the shape type
  const r = attributes?.style?.border?.radius || "20px";
  const s = invertedRadiusSize || "30px";
  const x = invertedRadiusX || "20px";
  const y = invertedRadiusY || "10px";
  const mask = (0,_utils_generate_mask__WEBPACK_IMPORTED_MODULE_7__.generateMask)(invertedRadiusShapeType, r, s, x, y);

  // Define inline style
  const inlineStyle = {
    ...props.style,
    "--mask": mask
  };
  return {
    ...props,
    style: inlineStyle,
    className: classes
  };
});
})();

/******/ })()
;
//# sourceMappingURL=index.js.map