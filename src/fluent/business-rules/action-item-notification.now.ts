import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { sendActionItemNotification } from '../../server/action-item-notifications.js'

BusinessRule({
    $id: Now.ID['action_item_assigned_notification'],
    name: 'Action Item Assignment Notification',
    table: 'x_1472516_meet_tra_action_item',
    when: 'after',
    action: ['insert'],
    script: sendActionItemNotification,
    active: true,
    order: 100,
    description: 'Send notification when action item is assigned'
})