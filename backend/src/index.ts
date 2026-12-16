import { createApp } from './app';

const PORT = process.env.PORT || 3000;

createApp(process.env.PORTFOLIO_WRITE_TOKEN).listen(Number(PORT), '127.0.0.1', () => {
    console.log(`Portfolio API listening on http://127.0.0.1:${PORT}`);
});
