/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import {
	__experimentalToolsPanelItem as ToolsPanelItem,
	__experimentalToggleGroupControl as ToggleGroupControl,
	__experimentalToggleGroupControlOptionIcon as ToggleGroupControlOptionIcon,
	__experimentalUnitControl as UnitControl,
	Flex,
	FlexItem,
} from "@wordpress/components";

/**
 * Internal dependencies
 */

import DimensionControl from "./dimension-control";
import { TopLeft, TopRight, BottomRight, BottomLeft } from "../utils/icons";

/**
 * Inverted Radius Controls Component
 *
 * @param {Object} props Component props
 * @param {Object} props.attributes Block attributes
 * @param {Function} props.setAttributes Function to update attributes
 * @returns {JSX.Element} Inverted radius controls
 */
const InvertedRadiusControls = ({ attributes, setAttributes, clientId }) => {
	const {
		invertedRadiusShapeType,
		invertedRadiusSize,
		invertedRadiusX,
		invertedRadiusY,
	} = attributes;

	return (
		<ToolsPanelItem
			hasValue={() => !!invertedRadiusShapeType}
			label={__("Inverted Radius", "inverted-radius")}
			onDeselect={() =>
				setAttributes({
					invertedRadiusShapeType: undefined,
					invertedRadiusSize: undefined,
					invertedRadiusX: undefined,
					invertedRadiusY: undefined,
				})
			}
			resetAllFilter={() => ({
				invertedRadiusShapeType: undefined,
				invertedRadiusSize: undefined,
				invertedRadiusX: undefined,
				invertedRadiusY: undefined,
			})}
			onSelect={() =>
				setAttributes({
					invertedRadiusShapeType: "top-right",
					invertedRadiusSize: "30px",
					invertedRadiusX: "30px",
					invertedRadiusY: "30px",
				})
			}
			panelId={clientId}
		>
			<ToggleGroupControl
				label="Shape Type"
				value={invertedRadiusShapeType}
				onChange={(value) => setAttributes({ invertedRadiusShapeType: value })}
				isBlock
				__nextHasNoMarginBottom
				__next40pxDefaultSize
			>
				<ToggleGroupControlOptionIcon
					icon={TopLeft}
					value="top-left"
					label="Top left"
				/>
				<ToggleGroupControlOptionIcon
					icon={TopRight}
					value="top-right"
					label="Top right"
				/>
				<ToggleGroupControlOptionIcon
					icon={BottomRight}
					value="bottom-right"
					label="Bottom right"
				/>
				<ToggleGroupControlOptionIcon
					icon={BottomLeft}
					value="bottom-left"
					label="Bottom left"
				/>
			</ToggleGroupControl>
			<Flex style={{ marginBottom: "16px", marginTop: "16px" }}>
				<FlexItem isBlock>
					<UnitControl
						label={__("X Offset", "inverted-radius")}
						units={[
							{
								label: "px",
								value: "px",
							},
							{
								label: "em",
								value: "em",
							},
							{
								label: "rem",
								value: "rem",
							},
							{
								label: "vw",
								value: "vw",
							},
						]}
						value={invertedRadiusX}
						onChange={(value) => setAttributes({ invertedRadiusX: value })}
						max={1000}
						min={1}
						size={"__unstable-large"}
					/>
				</FlexItem>
				<FlexItem isBlock>
					<UnitControl
						label={__("Y Offset", "inverted-radius")}
						units={[
							{
								label: "px",
								value: "px",
							},
							{
								label: "em",
								value: "em",
							},
							{
								label: "rem",
								value: "rem",
							},
							{
								label: "vh",
								value: "vh",
							},
						]}
						value={invertedRadiusY}
						onChange={(value) => setAttributes({ invertedRadiusY: value })}
						max={1000}
						min={1}
						size={"__unstable-large"}
					/>
				</FlexItem>
			</Flex>
			<DimensionControl
				label={__("Inner Curve", "inverted-radius")}
				value={invertedRadiusSize}
				onChange={(value) => setAttributes({ invertedRadiusSize: value })}
				max={100}
				min={1}
			/>
		</ToolsPanelItem>
	);
};

export default InvertedRadiusControls;
