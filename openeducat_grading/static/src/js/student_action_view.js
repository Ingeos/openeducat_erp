/** @odoo-module **/
import { Layout } from "@web/search/layout";
import { registry } from "@web/core/registry";
import { useService } from "@web/core/utils/hooks";
import { Component, onWillStart, useEffect, useState } from "@odoo/owl";

export class StudentActionView extends Component {
    setup() {
        var self = this;
        this.action = useService("action");
        this.orm = useService("orm");
        this.router = useService("router");
        this.state = useState({ showInactive: false, searchedView: {}, viewTree: {} });
        onWillStart(async () => {
            await this.orm.call('student.statistics', 'grading_statistics_data', [false, this.props.action])
            .then(function (data) {
                self.widget = data
            })
        });
    }
}
StudentActionView.components = { Layout };
StudentActionView.template = "openeducat_grading.student_action_view";
registry.category("actions").add("student_action_view", StudentActionView);
