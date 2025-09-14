import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/get-all-cows', async (req, res) => {
  try {
    const response = await fetch('https://n8n.srv747470.hstgr.cloud/webhook-test/cow-detail/get-all-cows');
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch cows', details: error });
  }
});

app.get('/api/get-cow-by-id', async (req, res) => {
  try {
    const cow_id = req.query.cow_id;
    const response = await fetch(`https://n8n.srv747470.hstgr.cloud/webhook-test/cow-detail/get-cow-by-id?cow_id=${encodeURIComponent(cow_id as string)}`);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch cow by id', details: error });
  }
});

app.post('/api/add-or-update-cow', async (req, res) => {
  try {
    const response = await fetch('https://n8n.srv747470.hstgr.cloud/webhook-test/cow-detail/add-or-update-cow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body),
    });
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add or update cow', details: error });
  }
});

app.listen(5000, () => console.log('Proxy running on port 5000'));