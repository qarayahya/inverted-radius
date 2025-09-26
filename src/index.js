/**
 * External dependencies
 */
import classnames from "classnames";

/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { addFilter } from "@wordpress/hooks";
import { getBlockSupport, getBlockType } from "@wordpress/blocks";
import { InspectorControls } from "@wordpress/block-editor";
import { createHigherOrderComponent } from "@wordpress/compose";

/**
 * Internal dependencies
 */
import InvertedRadiusControls from "./controls/inverted-radius-controls";
import { generateMask } from "./utils/generate-mask";
/*
 * Add inverted radius attributes to blocks that support shadow.
 *
 * @param {object} settings block settings
 * @param {string} name block name
 * @returns {object} modified settings
 */
addFilter(
	"blocks.registerBlockType",
	"inverted-radius/add-attributes",
	function (settings, name) {
		// Checks if the block supports shadow.
		const hasShadowSupport = () => {
			const shadowSupport = getBlockSupport(settings, "shadow");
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
					type: "string",
				},
				invertedRadiusSize: {
					type: "string",
				},
				invertedRadiusX: {
					type: "string",
				},
				invertedRadiusY: {
					type: "string",
				},
			},
		};
	},
);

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
addFilter(
	"editor.BlockEdit",
	"inverted-radius/add-inspector-controls",
	createHigherOrderComponent((BlockEdit) => {
		return (props) => {
			const { name, attributes, setAttributes, clientId } = props;

			// Check if block is supported
			const isSupportedBlock = () => {
				return ["core/group", "core/cover", "core/image"].includes(name);
			};

			return (
				<>
					<BlockEdit {...props} />

					{isSupportedBlock() && (
						<InspectorControls group="border">
							<InvertedRadiusControls
								attributes={attributes}
								setAttributes={setAttributes}
								clientId={clientId}
							/>
						</InspectorControls>
					)}
				</>
			);
		};
	}),
);

/**
 * Add inline style & classes in the Editor.
 *
 * @param {Object} BlockListBlock
 */
addFilter(
	"editor.BlockListBlock",
	"inverted-radius/add-styles",
	createHigherOrderComponent((BlockListBlock) => {
		return (props) => {
			const { name, attributes } = props;

			// Check if block is supported
			const isSupportedBlock = () => {
				return ["core/group", "core/cover", "core/image"].includes(name);
			};

			// Only apply to supported blocks
			if (!isSupportedBlock()) {
				return <BlockListBlock {...props} />;
			}

			const {
				invertedRadiusShapeType,
				invertedRadiusSize,
				invertedRadiusX,
				invertedRadiusY,
			} = attributes;

			// Only apply styles if inverted radius is set
			if (!invertedRadiusShapeType) {
				return <BlockListBlock {...props} />;
			}

			// Define classes
			const classes = classnames(props?.className, {
				"has-inverted-radius": invertedRadiusShapeType,
			});

			// Calculate mask property using the shape type
			const r = attributes?.style?.border?.radius || "20px";
			const s = invertedRadiusSize || "30px";
			const x = invertedRadiusX || "20px";
			const y = invertedRadiusY || "10px";

			const mask = generateMask(invertedRadiusShapeType, r, s, x, y);

			// Define inline style
			const inlineStyle = {
				"--mask": mask,
			};

			return (
				<BlockListBlock
					{...props}
					wrapperProps={{
						style: {
							...props.wrapperProps?.style,
							...inlineStyle,
						},
					}}
					className={classes}
				/>
			);
		};
	}),
);

/**
 * Add inline style & classes on the Frontend.
 *
 * @param {Object} props Block props
 * @param {Object} blockType Block type
 * @param {Object} attributes Block attributes
 */
addFilter(
	"blocks.getSaveContent.extraProps",
	"inverted-radius/add-frontend-styles",
	(props, blockType, attributes) => {
		const {
			invertedRadiusShapeType,
			invertedRadiusSize,
			invertedRadiusX,
			invertedRadiusY,
		} = attributes;

		// Only apply if inverted radius is set
		if (!invertedRadiusShapeType) {
			return props;
		}

		// Define classes
		const classes = classnames(props?.className, {
			"has-inverted-radius": invertedRadiusShapeType,
		});

		// TODO: Allow multiple shapes in the same block

		// Calculate mask property using the shape type
		const r = attributes?.style?.border?.radius || "20px";
		const s = invertedRadiusSize || "30px";
		const x = invertedRadiusX || "20px";
		const y = invertedRadiusY || "10px";

		const mask = generateMask(invertedRadiusShapeType, r, s, x, y);

		// Define inline style
		const inlineStyle = {
			...props.style,
			"--mask": mask,
		};

		return {
			...props,
			style: inlineStyle,
			className: classes,
		};
	},
);
