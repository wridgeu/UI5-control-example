sap.ui.define(
	["sap/ui/core/Control", "com/mrb/customcontrol/controls/BoxVis/BoxState", "sap/m/VBox", "sap/m/HBox", "sap/m/Text"],
	/**
	 * @param {sap.ui.core.Control} Control
	 * @param {com.mrb.customcontrol.controls.BoxVis.BoxState} BoxState
	 * @param {sap.m.VBox} VBox
	 * @param {sap.m.HBox} HBox
	 * @param {sap.m.Text} Text
	 * @returns {com.mrb.customcontrol.controls.BoxVis.Box}
	 */
	(Control, BoxState, VBox, HBox, Text) => {
		"use strict";
		return Control.extend("com.mrb.customcontrol.controls.BoxVis.Box", {
			metadata: {
				properties: {
					boxid: {
						type: "string",
						defaultValue: "",
					},
					boxtype: {
						type: "string",
						defaultValue: "BINU",
					},
					logpos: {
						type: "int",
						defaultValue: -1
					},
					state: {
						type: "com.mrb.customcontrol.controls.BoxVis.BoxState",
						defaultValue: BoxState.DEFAULT,
					},
				},
				aggregations: {
					_layout: {
						type: "sap.m.VBox",
						multiple: false,
						visibility: "hidden", // does not generate setter/getter
					},
				},
				events: {
					boxPressed: {
						enablePreventDefault: true,
					},
				},
			},

			/**
			 * Click-Event forwarding
			 * @param {sap.ui.base.Event} event
			 */
			onclick(event) {
				this.fireBoxPressed(); // the "id" parameter (source control id) is added by UI5
			},

			/**
			 * Builds the internal layout once. The renderer only renders it, so re-rendering
			 * neither creates new controls nor leaks the previous layout.
			 */
			init() {
				const layout = [];
				this._boxidText = new Text().addStyleClass("smallText sapUiTinyMargin");
				const itemsBottom = new HBox({
					width: "100%",
					justifyContent: "SpaceBetween",
					renderType: "Bare",
					items: [
						new Text({
							// bound to the app's i18n model, which propagates down the tree (cc → .. → view → component);
							// works because _layout is an aggregation of this control
							text: "{i18n>box.demoText}",
						}).addStyleClass("smallText sapUiTinyMargin"),
						this._boxidText,
					],
				});

				layout.push(
					new VBox({
						width: "100%",
						height: "100%",
						justifyContent: "End",
						renderType: "Bare",
						items: [itemsBottom],
					})
				);

				const layoutContainer = new VBox({
					fitContainer: true,
					alignContent: "Center",
					alignItems: "Center",
					items: layout,
					renderType: "Bare",
				}).addStyleClass("boxLayout");

				this.setAggregation("_layout", layoutContainer);
			},

			setBoxid(sBoxid) {
				this.setProperty("boxid", sBoxid, true); // the inner Text re-renders itself
				this._boxidText.setText(sBoxid);
				return this;
			},

			/**
			 * Usually this would be a seperate file "BoxRenderer"
			 */
			renderer: {
				apiVersion: 2,
				/**
				 * @param {sap.ui.core.RenderManager} RM 
				 * @param {com.mrb.customcontrol.controls.BoxVis.Box} Box 
				 */
				render(RM, Box) {
					RM.openStart("div", Box);
					RM.style("width", "100%");
					RM.style("flex", "1 1 49%");

					// state is typed as the BoxState enum, so UI5 rejects invalid values on set
					RM.class(Box.getState() === BoxState.ACTIVE ? "greenContainer" : "grayContainer");
					RM.openEnd();
					// The layout is built once in init; properties reach it via setters (boxid)
					// or model propagation (i18n). Renderers must not create or change controls.
					// See https://sdk.openui5.org/topic/c1512f6ce1454ff1913e3857bad56392 regarding different
					// property synchronization mechanisms.
					RM.renderControl(Box.getAggregation("_layout"));

					RM.close("div");
				},
			},
		});
	}
);
