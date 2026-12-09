sap.ui.define([
	"sap/ui/core/Control",
	"sap/m/Text"
],
	/**
	 * @param {sap.ui.core.Control} Control 
	 * @param {sap.m.Text} Text 
	 * @returns {com.mrb.customcontrol.controls.CCModelReactive}
	 */
	(Control, Text) => {
		"use strict";

		return Control.extend("com.mrb.customcontrol.controls.CCModelReactive", {
			metadata: {
				properties: {
					value: { type: "object" }
				},
				aggregations: {
					text: {
						type: "sap.m.Text",
						multiple: false,
						visibility: "hidden" // we make use of it internally only (no generation of getter/setter)
					}
				},
			},

			init() {
				// The aggregation could also be created within the XML, declaratively.
				this.setAggregation('text', new Text({ text: this._format(this.getValue()) }));
				// alternatively you can create & bind an internal default model here
				// and manage it from the outside → `customControl.getModel().setData({<somedata>})`
			},

			// Sync the inner Text here (called by the binding on every model change) instead of in the renderer:
			// renderers must not change controls. Suppressing invalidation is fine, the Text re-renders itself.
			setValue(oValue) {
				this.setProperty("value", oValue, true);
				this.getAggregation("text").setText(this._format(oValue));
				return this;
			},

			_format(oValue) {
				return JSON.stringify(oValue) || 'nothing to display - initial';
			},

			renderer: {
				apiVersion: 2,
				render(rm, control) {
					rm.openStart("div", control).openEnd();
					rm.renderControl(control.getAggregation("text"));
					rm.close("div");
				}
			}
		});
	});
