const fs = require('fs');
const path = 'C:/Users/Hema/.gemini/antigravity-backup/scratch/Updated_Project_Hema/original royal_punjab/public/tourism.html';
let content = fs.readFileSync(path, 'utf8');

const regex = /<div class="gallery-grid">[\s\S]*?<\/div>\s*<\/div>\s*<\/section>/;

const newCarousel = `<div class="carousel-wrapper" style="max-width: 800px; margin: 0 auto; border: 2px solid var(--gold); border-radius: 20px; overflow: hidden; box-shadow: 0 15px 35px rgba(197, 155, 39, 0.2); aspect-ratio: 16/9; position: relative;">
                <div class="carousel-inner" id="tourism-gallery-slider">
                    <img src="assets/Tourism_Page_Images/Travel_Gallery_Section_Images/1.jfif" alt="Gallery Image 1" class="carousel-img active" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.5s ease-in-out;">
                    <img src="assets/Tourism_Page_Images/Travel_Gallery_Section_Images/2.jfif" alt="Gallery Image 2" class="carousel-img" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.5s ease-in-out;">
                    <img src="assets/Tourism_Page_Images/Travel_Gallery_Section_Images/3.jfif" alt="Gallery Image 3" class="carousel-img" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.5s ease-in-out;">
                    <img src="assets/Tourism_Page_Images/Travel_Gallery_Section_Images/4.jfif" alt="Gallery Image 4" class="carousel-img" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.5s ease-in-out;">
                    <img src="assets/Tourism_Page_Images/Travel_Gallery_Section_Images/5.jfif" alt="Gallery Image 5" class="carousel-img" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.5s ease-in-out;">
                    <img src="assets/Tourism_Page_Images/Travel_Gallery_Section_Images/6.jfif" alt="Gallery Image 6" class="carousel-img" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.5s ease-in-out;">
                    <img src="assets/Tourism_Page_Images/Travel_Gallery_Section_Images/7.jfif" alt="Gallery Image 7" class="carousel-img" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.5s ease-in-out;">
                    <img src="assets/Tourism_Page_Images/Travel_Gallery_Section_Images/8.jfif" alt="Gallery Image 8" class="carousel-img" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.5s ease-in-out;">
                </div>
            </div>
            <style>
                #tourism-gallery-slider .carousel-img.active { opacity: 1 !important; z-index: 2; }
            </style>
            <script>
                document.addEventListener('DOMContentLoaded', () => {
                    let tourImgs = document.querySelectorAll('#tourism-gallery-slider .carousel-img');
                    if(tourImgs.length > 0) {
                        let idx = 0;
                        setInterval(() => {
                            tourImgs[idx].classList.remove('active');
                            idx = (idx + 1) % tourImgs.length;
                            tourImgs[idx].classList.add('active');
                        }, 1000);
                    }
                });
            </script>
        </div>
    </section>`;

if (regex.test(content)) {
    const newContent = content.replace(regex, newCarousel);
    fs.writeFileSync(path, newContent, 'utf8');
    console.log('Successfully updated tourism.html');
} else {
    console.log('Could not find tags with regex.');
}
