import { isDbEnabled } from '../config/database.js';
import { stripe } from '../config/stripe.js';

export function health(_, res) {
  res.json({
    ok: true,
    database: isDbEnabled() ? 'mongodb' : 'memory',
    payments: stripe ? 'stripe' : 'demo'
  });
}
