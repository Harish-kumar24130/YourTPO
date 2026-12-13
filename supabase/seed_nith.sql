-- ==========================================================================
-- YourTPO Idempotent Seed SQL — NIT Hamirpur Launch College
-- Safe to run multiple times without creating duplicate records.
-- ==========================================================================

insert into public.colleges (name, city, state, email, email_domain, status)
values (
  'National Institute of Technology, Hamirpur',
  'Hamirpur',
  'Himachal Pradesh',
  'tpo@nith.ac.in',
  'nith.ac.in',
  'approved'
)
on conflict (email_domain) do nothing;

insert into public.companies (name, website, description)
values
  ('Atlassian', 'https://www.atlassian.com/company/careers', 'Collaboration and productivity software company building Jira, Confluence, and Bitbucket.'),
  ('D. E. Shaw India', 'https://www.deshawindia.com', 'Global investment and technology development firm.'),
  ('Texas Instruments', 'https://careers.ti.com', 'Global semiconductor design and manufacturing leader.'),
  ('Sprinklr', 'https://www.sprinklr.com/careers', 'Unified customer experience management (Unified-CXM) platform.'),
  ('ZS Associates', 'https://www.zs.com/careers', 'Management consulting and technology firm.'),
  ('Larsen & Toubro (L&T)', 'https://www.larsentoubro.com/careers', 'Indian multinational engaged in EPC projects and engineering.'),
  ('Zomato (Eternal)', 'https://www.zomato.com/careers', 'Food delivery and quick-commerce technology platform.')
on conflict (name) do nothing;
