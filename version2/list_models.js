const https = require('https');
require('dotenv').config();

const key = process.env.GEMINI_API_KEY;
https.get(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}`, (res) => {
    let data = '';
    res.on('data', d => data += d);
    res.on('end', () => {
        const models = JSON.parse(data).models;
        models.forEach(m => console.log(m.name, "->", JSON.stringify(m.supportedGenerationMethods)));
    });
}).on('error', e => console.error(e));
