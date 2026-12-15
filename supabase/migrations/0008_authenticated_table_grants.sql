-- RLS policies restrict rows; authenticated still needs table privileges to run host queries.
grant select, insert, update, delete on events, event_schedules to authenticated;
grant select, update, delete on event_rsvps to authenticated;
grant select, insert, update, delete on rsvp_guests to authenticated;
