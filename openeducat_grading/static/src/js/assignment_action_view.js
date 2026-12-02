/** @odoo-module **/
import { Component, useState, onWillStart } from '@odoo/owl';
import { registry } from '@web/core/registry';
import { useService } from '@web/core/utils/hooks';
import { Layout } from '@web/search/layout';

export class AssignmentActionView extends Component {
    setup() {
        var self = this;
        this.orm = useService('orm');
        this.state = useState({
            hasControlPanel: true,
            widget: {},  // Initialize widget as an empty object
        });

        onWillStart(async () => {
            try {
                const data = await this.orm.call('assignment.statistics', 'static_data', [false, this.props.action]);
                self.widget = data  // Set fetched data into widget
            } catch (error) {
                console.error('Error loading data:', error);
            }
        });
    }
}

AssignmentActionView.components = { Layout };
AssignmentActionView.template = 'openeducat_grading.assignment_action_view';
registry.category('actions').add('assignment_action_view', AssignmentActionView);
