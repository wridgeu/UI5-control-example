sap.ui.define([
	"sap/m/Input",
	"sap/m/InputRenderer",
	"sap/m/Button",
	"sap/m/MessageToast"
],
	/**
	 * @param {sap.m.Input} Input 
	 * @param {sap.m.InputRenderer} InputRenderer 
	 * @param {sap.m.Button} Button 
	 * @param {sap.m.MessageToast} MessageToast 
	 * @returns 
	 */
	(Input, InputRenderer, Button, MessageToast) => {
		"use strict";

		return Input.extend("com.mrb.customcontrol.controls.ExtendedInput", {
			metadata: {
				properties: {
					testProperty: {
						type: "string",
						defaultValue: "someTestProperty"
					}
				},
				aggregations: {
					button: {
						type: "sap.m.Button",
						multiple: false,
						visibility: "public"
					}
				},
				events: {
					select: {
						enablePreventDefault: true,
						parameters: {
							"parameterOne": { type: "string" }
						}
					},
					press: {}
				},
			},

			init() {
				Input.prototype.init.call(this);
				this.addStyleClass("extendedInput"); // see css/style.css
				//tell attach us to the event and call our method
				this.attachValueHelpRequest(this.onValueHelpRequest);
				this.attachChange(this._onChange);
				this.setButton(new Button({
					text: "This is an aggregation",
					press: () => {
						this.firePress();
						MessageToast.show("fired Press event, check console");
					}
				}));
			},

			onValueHelpRequest() {
				MessageToast.show("onValueHelpRequest has been fired");
				this.fireSelect({
					parameterOne: "someText"
				});
			},
			// must not be named "onChange": that would override sap.m.InputBase#onChange,
			// which updates the value and fires the "change" event
			_onChange() {
				MessageToast.show("onChange has been fired in extended control");
			},

			// extends the standard InputRenderer; the button goes into its writeDecorations hook
			// because apiVersion 2 requires a single root element per control
			renderer: {
				apiVersion: 2,
				/**
				 * @param {sap.ui.core.RenderManager} RM
				 * @param {com.mrb.customcontrol.controls.ExtendedInput} ExtendedInput
				 */
				writeDecorations(RM, ExtendedInput) {
					InputRenderer.writeDecorations.apply(this, arguments);
					RM.renderControl(ExtendedInput.getButton()); // render custom button aggregation
				}
			}
		});
	});