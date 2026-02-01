
const fs = require('fs');
const path = require('path');
const https = require('https');

const dataFilePath = 'src/data/news_adjusted.json';
const imageDir = 'public/news-images';

// Create directory if it doesn't exist
if (!fs.existsSync(imageDir)) {
    fs.mkdirSync(imageDir, { recursive: true });
}

fs.readFile(dataFilePath, 'utf8', (err, data) => {
    if (err) {
        console.error(`Error reading ${dataFilePath}:`, err);
        return;
    }

    let newsData;
    try {
        newsData = JSON.parse(data);
    } catch (parseErr) {
        console.error('Error parsing JSON data:', parseErr);
        return;
    }

    const downloadPromises = newsData.map(article => {
        const imageUrl = article.imageUrl;
        if (!imageUrl || !imageUrl.startsWith('http')) {
            return Promise.resolve();
        }

        const filename = path.basename(new URL(imageUrl).pathname);
        const localImagePath = path.join(imageDir, filename);
        const publicImagePath = `/${path.join('news-images', filename).replace(/\\/g, '/')}`;

        article.imageUrl = publicImagePath;

        return new Promise((resolve) => {
            const file = fs.createWriteStream(localImagePath);
            https.get(imageUrl, (response) => {
                if (response.statusCode !== 200) {
                    console.error(`Failed to download ${imageUrl}. Status: ${response.statusCode}`);
                    resolve();
                    return;
                }
                response.pipe(file);
                file.on('finish', () => {
                    file.close(() => {
                        console.log(`Downloaded: ${filename}`);
                        resolve();
                    });
                });
            }).on('error', (err) => {
                fs.unlink(localImagePath, () => {});
                console.error(`Error downloading ${imageUrl}: ${err.message}`);
                resolve();
            });
        });
    });

    Promise.all(downloadPromises).then(() => {
        fs.writeFile(dataFilePath, JSON.stringify(newsData, null, 2), 'utf8', (writeErr) => {
            if (writeErr) {
                console.error(`Error writing updated data to ${dataFilePath}:`, writeErr);
                return;
            }
            console.log('Finished downloading images and updated news_adjusted.json successfully.');
        });
    }).catch(err => {
        console.error('An error occurred during the image download process:', err);
    });
});
