
# Part of OpenEduCat. See LICENSE file for full copyright & licensing details.

##############################################################################
#
#    OpenEduCat Inc.
#    Copyright(C) 2009-TODAY OpenEduCat Inc(<http://www.openeducat.org>).
#
##############################################################################
from odoo import api, fields, models


class OpAssignmentSubLines(models.Model):
    _inherit = "op.assignment.sub.line"

    evaluation_boolean = fields.Boolean("Evaluation Boolean", compute="hide_grade")

    @api.depends('assignment_id','assignment_id.evaluation_type')
    @api.onchange('assignment_id','assignment_id.evaluation_type')
    def hide_grade(self):
        for sub in self:
            if sub.assignment_id.evaluation_type == 'grade':
                sub.evaluation_boolean = True
            else:
                sub.evaluation_boolean = False
