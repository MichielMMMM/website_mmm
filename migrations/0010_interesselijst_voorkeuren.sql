ALTER TABLE waitlist_signups
  ADD COLUMN options_experience TEXT
  CHECK (options_experience IN ('none', 'some', 'a_lot'));

ALTER TABLE waitlist_signups
  ADD COLUMN investment_amount TEXT
  CHECK (investment_amount IN ('under_10000', '10000_to_25000', 'over_25000'));

ALTER TABLE waitlist_signups
  ADD COLUMN investment_goal TEXT
  CHECK (investment_goal IN ('supplementary_pension', 'additional_income', 'wealth_growth'));
