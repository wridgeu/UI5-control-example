/**
 * Enum for the possible states of a Box.
 *
 * @typedef {object} com.mrb.customcontrol.controls.BoxVis.BoxState
 * @property {string} ACTIVE
 * @property {string} INACTIVE
 * @property {string} DEFAULT
 */

sap.ui.define(["sap/ui/base/DataType"], (DataType) => {
	"use strict";

	/**
	 * Possible states of a Box.
	 * @public
	 * @enum {string}
	 */
	const BoxState = Object.freeze({
		/**
		 * @public
		 */
		ACTIVE: "A",
		/**
		 * @public
		 */
		INACTIVE: "I",
		/**
		 * @public
		 */
		DEFAULT: "D",
	});

	// registered so it can be used as a property type (mandatory in UI5 2.x).
	// Bound values must be the enum values ("A"); XML literals use the keys ("ACTIVE").
	DataType.registerEnum("com.mrb.customcontrol.controls.BoxVis.BoxState", BoxState);

	return BoxState;
});
