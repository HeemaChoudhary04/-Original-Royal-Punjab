const fs = require('fs');
const path = 'C:/Users/Hema/.gemini/antigravity-backup/scratch/Updated_Project_Hema/original royal_punjab/public/history.html';
let content = fs.readFileSync(path, 'utf8');

// 1. Fix image name
content = content.replace(/Ancient Punjab\.jpg/g, 'Ancient_Punjab.jpg');

// 2. Change background of Punjab Through Ages section
content = content.replace(
    /background: url\('https:\/\/upload\.wikimedia\.org.*?\/1200px-Battle_of_Chillianwala\.jpg'\)/g,
    "background: url('assets/History_Page_Images/Hero_Image.png')"
);

// 3. Add image to Ancient Punjab card in Punjab Through Ages
// The text is: <h3>🏺 Ancient Punjab <span class="punjabi-highlight">ਪ੍ਰਾਚੀਨ ਪੰਜਾਬ</span></h3>
const ancientCardHeading = '<h3>🏺 Ancient Punjab <span class="punjabi-highlight">ਪ੍ਰਾਚੀਨ ਪੰਜਾਬ</span></h3>';
if (content.includes(ancientCardHeading) && !content.includes('assets/History_Page_Images/Ancient_Punjab.jpg" alt="Ancient Punjab"')) {
    content = content.replace(
        ancientCardHeading,
        `${ancientCardHeading}\n                        <img src="assets/History_Page_Images/Ancient_Punjab.jpg" alt="Ancient Punjab" style="width: 100%; border-radius: 8px; margin: 15px 0; border: 1px solid rgba(212, 175, 55, 0.3); object-fit: cover; height: 200px;">`
    );
}

// 4. Make all main headings and their punjabi translations "in line" (side by side)
// We will wrap them in a flex container.
function makeInline(html, h2Text, h3Text) {
    const regex = new RegExp(
        `<h2[^>]*>(.*?)<\\/h2>\\s*<h3[^>]*>(.*?)<\\/h3>`,
        'gs'
    );
    
    return html.replace(regex, (match, p1, p2) => {
        // Strip out the inline style for text-align/display from inside p1, p2 if needed, 
        // but it's easier to just rebuild them.
        // The original matches are:
        // p1 = Five Epochs of Glory
        // p2 = ਪੰਜਾਬ ਦੇ ਪੰਜ ਇਤਿਹਾਸਕ ਯੁੱਗ
        
        let newH2 = `<h2 class="section-title reveal" style="color: var(--gold); font-size: 3rem; margin-bottom: 0; font-family: 'Cinzel', serif; display: inline-block; margin-right: 20px;">${p1}</h2>`;
        
        // Sometimes the section title has white color instead of gold
        if (p1.includes('Punjab Through Ages') || p1.includes('Freedom Fighters')) {
            newH2 = `<h2 class="section-title reveal" style="color: #fff; font-size: 3rem; margin-bottom: 0; font-family: 'Cinzel', serif; display: inline-block; margin-right: 20px;">${p1}</h2>`;
        }
        
        const newH3 = `<h3 style="font-family: 'Mukta Malar', sans-serif; font-size: 1.6rem; color: var(--cream); margin-top: 0; margin-bottom: 0; display: inline-block;">${p2}</h3>`;
        
        return `<div style="display: flex; align-items: center; justify-content: center; flex-wrap: wrap; margin-bottom: 30px;">
                    ${newH2}
                    ${newH3}
                </div>`;
    });
}

// Rebuild headings
content = makeInline(content);

fs.writeFileSync(path, content, 'utf8');
console.log('Successfully updated history.html');
