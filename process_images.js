const Jimp = require('jimp');

const logo_path = 'C:\\Users\\tushar\\.gemini\\antigravity\\brain\\17817c72-7e88-4006-a304-923f41928b96\\media__1774704287548.png';
const man_path = 'C:\\Users\\tushar\\.gemini\\antigravity\\brain\\17817c72-7e88-4006-a304-923f41928b96\\media__1774704287697.jpg';
const out_dir = 'e:\\portfolio\\Template_file\\uniqeme\\assets\\images\\';

async function processImages() {
    try {
        console.log("Loading logo...");
        const logo = await Jimp.read(logo_path);
        
        // Make black transparent
        logo.scan(0, 0, logo.bitmap.width, logo.bitmap.height, function(x, y, idx) {
            // Read RGB values
            const r = this.bitmap.data[idx];
            const g = this.bitmap.data[idx + 1];
            const b = this.bitmap.data[idx + 2];
            
            // If it's very dark (close to black), make transparent
            if (r < 40 && g < 40 && b < 40) {
                this.bitmap.data[idx + 3] = 0; // alpha to 0
            }
        });
        
        await logo.writeAsync(out_dir + 'logo.png');
        console.log("Logo updated.");

        const manImages = [
            "about-faq.png", "blog-1.png", "blog-2.png", "blog-3.png", "blog-4.png", "blog-5.png", "blog-6.png",
            "blog-author.png", "blog-details-2.png", "blog-details-3.png", "blog-details.png",
            "contact.png", "experience.png", "hero.png", "mark-enzo-about.png", "mark-enzo.png",
            "portfolio-details-1.png", "portfolio-details-2.png", "portfolio-details-3.png", "portfolio-details-4.png",
            "portfolio-details-5.png", "portfolio-details-6.png", "portfolio-details-7.png",
            "project-1.png", "project-2.png", "project-3.png", "project-4.png", "project-5.png", "project-6.png",
            "service-details-1.png", "service-details-2.png", "service-details-3.png", "service-img.png",
            "user-1.png", "user-2.png", "user-3.png", "user-4.png", "watch-video.png"
        ];
        
        console.log("Loading man image...");
        const man = await Jimp.read(man_path);
        
        const fs = require('fs');
        for (const imgName of manImages) {
            const origPath = out_dir + imgName;
            if (fs.existsSync(origPath)) {
                try {
                    const orig = await Jimp.read(origPath);
                    const width = orig.bitmap.width;
                    const height = orig.bitmap.height;
                    
                    const newImg = man.clone();
                    newImg.cover(width, height); // cover will resize and crop to aspect ratio
                    await newImg.writeAsync(origPath);
                    console.log(`Replaced ${imgName}`);
                } catch(e) {
                    console.log(`Failed for ${imgName}:`, e.message);
                }
            }
        }
        console.log("All done!");
    } catch(err) {
        console.error(err);
    }
}
processImages();
