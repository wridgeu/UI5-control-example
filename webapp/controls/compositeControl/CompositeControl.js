sap.ui.define([
    "sap/ui/core/Control",
    "sap/ui/layout/HorizontalLayout",
    "sap/m/Label",
    "sap/m/Input",
    "sap/m/Button"
],
    /**
     * Standard composite control (replaces the deprecated sap.ui.core.XMLComposite,
     * see https://github.com/SAP/openui5/issues/3429#issuecomment-1314994428)
     * @param {sap.ui.core.Control} Control
     * @param {sap.ui.layout.HorizontalLayout} HorizontalLayout
     * @param {sap.m.Label} Label
     * @param {sap.m.Input} Input
     * @param {sap.m.Button} Button
     * @returns {com.mrb.customcontrol.controls.compositeControl.CompositeControl}
     */
    (Control, HorizontalLayout, Label, Input, Button) => {
        "use strict";

        return Control.extend("com.mrb.customcontrol.controls.compositeControl.CompositeControl", {

            metadata: {
                properties: {
                    label: "string",
                    value: "string"
                },
                aggregations: {
                    _layout: { type: "sap.ui.layout.HorizontalLayout", multiple: false, visibility: "hidden" }
                },
                events: {
                    compositeControlEvent: {}
                }
            },

            init() {
                this._label = new Label().addStyleClass("sapUiSmallMargin");
                // keep "value" in sync with user input (XMLComposite did this via two-way {$this>value})
                this._input = new Input({
                    liveChange: (oEvt) => this.setProperty("value", oEvt.getParameter("value"), true)
                });
                this.setAggregation("_layout", new HorizontalLayout({
                    content: [
                        this._label,
                        this._input,
                        new Button({ icon: "sap-icon://sys-help", press: this.handlePress.bind(this) })
                    ]
                }));
            },

            setLabel(sLabel) {
                this.setProperty("label", sLabel, true);
                this._label.setText(sLabel);
                return this;
            },

            setValue(sValue) {
                this.setProperty("value", sValue, true);
                this._input.setValue(sValue);
                return this;
            },

            handlePress(oEvt) {
                this.fireEvent("compositeControlEvent", oEvt);
                // or this.fireCompositeControlEvent(oEvt)
            },

            renderer: {
                apiVersion: 2,
                render(oRM, oControl) {
                    oRM.openStart("div", oControl);
                    oRM.openEnd();
                    oRM.renderControl(oControl.getAggregation("_layout"));
                    oRM.close("div");
                }
            }
        });
    });
