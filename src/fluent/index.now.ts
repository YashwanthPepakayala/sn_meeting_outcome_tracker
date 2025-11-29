import '@servicenow/sdk/global'

// Import all table definitions
import './tables/meeting.now.ts'
import './tables/action-item.now.ts'
import './tables/decision.now.ts'

// Import business rules
import './business-rules/action-item-notification.now.ts'

// Import scheduled scripts
import './scheduled-scripts/daily-reminders.now.ts'

// Import roles
import './roles/meeting-roles.now.ts'

// Import UI pages
import './ui-pages/meeting-tracker.now.ts'