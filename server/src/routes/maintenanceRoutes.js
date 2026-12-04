import express from 'express';
import { protect, adminOnly } from '../middlewares/authMiddleware.js';
import { getR2Table, updateR2Table } from '../services/r2Service.js';

const router = express.Router();

const MAINTENANCE_KEY = 'maintenance_mode';

export function parseMaintenanceEnabled(settings) {
  if (!Array.isArray(settings)) return false;
  const entry = settings.find((item) => item && item.key === MAINTENANCE_KEY);
  if (!entry) return false;
  return entry.value === true || entry.value === 'true';
}

// Public read-only endpoint: returns only whether maintenance mode is enabled
router.get('/', async (_req, res) => {
  try {
    const settings = await getR2Table('site_settings');
    res.json({ enabled: parseMaintenanceEnabled(settings) });
  } catch (err) {
    console.error('[Maintenance] Failed to read maintenance status:', err.message);
    res.status(500).json({ message: 'Unable to check maintenance status' });
  }
});

// Server-verified admin check
router.get('/admin-check', protect, adminOnly, (_req, res) => {
  res.json({ isAdmin: true });
});

// Admin-only persistent toggle
router.put('/', protect, adminOnly, async (req, res) => {
  try {
    if (typeof req.body?.enabled !== 'boolean') {
      return res.status(400).json({ message: 'Invalid payload: enabled must be a boolean' });
    }

    const enabled = req.body.enabled;
    const settings = (await getR2Table('site_settings')) || [];
    const nextSettings = Array.isArray(settings) ? [...settings] : [];
    const idx = nextSettings.findIndex((item) => item && item.key === MAINTENANCE_KEY);
    const record = {
      key: MAINTENANCE_KEY,
      value: String(enabled),
      updated_at: new Date().toISOString(),
    };

    if (idx >= 0) {
      nextSettings[idx] = { ...nextSettings[idx], ...record };
    } else {
      nextSettings.push(record);
    }

    await updateR2Table('site_settings', nextSettings);
    res.json({ enabled });
  } catch (err) {
    console.error('[Maintenance] Failed to update maintenance status:', err.message);
    res.status(500).json({ message: 'Failed to update maintenance status' });
  }
});

export default router;
