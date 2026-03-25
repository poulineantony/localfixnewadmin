# localfixnewadmin Backoffice Modules

## Mandatory modules

- Dashboard
- Tenant management
- Country management
- Zone management
- Provider management
- User management
- Role management
- Language management
- Translation management
- Dynamic content management
- Legal document management
- Payment method management
- Feature flag management
- Audit logs
- AI/MCP activity monitor

## Language admin rules

- English always exists
- English cannot be removed
- Country decides default language
- Provider can override allowed languages if required
- Missing translations must be visible in admin reports

## Backend dependency

Backoffice must call the new backend route set for `localfixnew` and use the separate `localfixnew_db` data domain.

