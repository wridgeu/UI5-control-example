/**
 * Enum for the possible Orientations of a Bin
 *
 * @typedef {object} com.mrb.customcontrol.controls.BoxVis.BoxOrientation
 * @property {string} RIGHT
 * @property {string} LEFT
 */

sap.ui.define(["sap/ui/base/DataType"], (DataType) => {
	"use strict";

	/**
	 * Possible orientation of a bin.
	 * @public
	 * @enum {string}
	 */
	const BoxOrientation = Object.freeze({
		/**
		 * @public
		 *
		 * Right means that the boxes
		 * are ordered in sequence
		 * [1,2]
		 * [3,4]
		 */
		RIGHT: "RE",
		/**
		 * @public
		 *
		 * Left means that the boxes
		 * are ordered in reverse sequence
		 * [4,3]
		 * [2,1]
		 */
		LEFT: "LI",
	});

	// registered so it can be used as a property type (mandatory in UI5 2.x).
	// Bound values must be the enum values ("A"); XML literals use the keys ("ACTIVE").
	DataType.registerEnum("com.mrb.customcontrol.controls.BoxVis.BoxOrientation", BoxOrientation);

	return BoxOrientation;
});
