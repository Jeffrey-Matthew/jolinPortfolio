with portfolio_order (id, position) as (
    values
        ('incident-monitoring-suite', 1),
        ('database-query-optimizer', 2),
        ('backup-automation-system', 3),
        ('rca-sla-dashboard', 4),
        ('onboarding-sop-confluence-hub', 5),
        ('api-debugging-postman-suite', 6),
        ('splunk-appdynamics-observability-pipeline', 7),
        ('servicenow-p1-p2-incident-tracker', 8),
        ('ci-cd-jenkins-batch-scheduler', 9)
),
import_latest as (
    select max(projects.created_at) as created_at
    from public.projects join portfolio_order using (id)
)
update public.projects
set created_at = import_latest.created_at - (portfolio_order.position - 1) * interval '1 second'
from portfolio_order cross join import_latest
where projects.id = portfolio_order.id;
