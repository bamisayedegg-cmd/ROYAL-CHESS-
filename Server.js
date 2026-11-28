const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// 1. THIS URL CREATES THE PAYMENT LINK
app.post('/start-payment', async (req, res) => {
    const { email, amount, userId } = req.body;
    
    const response = await fetch("https://api.paystack.co/transaction/initialize", {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email,
            amount: amount * 100,
            metadata: { userId }
        })
    });
    
    const data = await response.json();
    res.json(data);
});

// 2. THIS URL IS YOUR WEBHOOK THAT AUTOMATICALLY UPGRADES THE PLAYER
app.post('/paystack-webhook', async (req, res) => {
    const event = req.body;

    if (event && event.event === 'charge.success') {
        const userId = event.data.metadata.userId;
        const reference = event.data.reference;

        console.log(`Payment successful for user: ${userId}. Updating database...`);
        // Add your database update logic here
    }

    res.sendStatus(200);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

  
