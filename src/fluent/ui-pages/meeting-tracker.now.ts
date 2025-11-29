import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import meetingTracker from '../../client/index.html'

export const meeting_tracker_ui = UiPage({
    $id: Now.ID['meeting_tracker_main'],
    endpoint: 'x_1472516_meet_tra_meeting_tracker.do',
    description: 'Premium Meeting Outcome Tracker - Modern UI for comprehensive meeting management',
    category: 'general',
    html: meetingTracker,
    direct: true
})