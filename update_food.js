const fs = require('fs');
const path = 'C:/Users/Hema/.gemini/antigravity-backup/scratch/Updated_Project_Hema/original royal_punjab/public/food.html';
let content = fs.readFileSync(path, 'utf8');

const regex = /<div class="gallery-grid">[\s\S]*?<\/div>\s*<\/div>\s*<\/section>/;

const newCarousel = `<div class="carousel-wrapper" style="max-width: 800px; margin: 0 auto; border: 2px solid var(--gold); border-radius: 20px; overflow: hidden; box-shadow: 0 15px 35px rgba(197, 155, 39, 0.2); aspect-ratio: 16/9; position: relative;">
                <div class="carousel-inner" id="food-gallery-slider">
                    <img src="assets/Food_Page_Images/food.jpg" alt="Authentic Punjabi Thali" class="carousel-img active" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.5s ease-in-out;">
                    <img src="assets/Food_Page_Images/street_food_stall.jpg" alt="Street Food Stall" class="carousel-img" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.5s ease-in-out;">
                    <img src="assets/Food_Page_Images/royal_banquet_spread.jpg" alt="Royal Banquet Spread" class="carousel-img" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.5s ease-in-out;">
                    <img src="assets/Food_Page_Images/food2.jpg" alt="Dhaba Interior" class="carousel-img" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.5s ease-in-out;">
                    <img src="assets/Food_Page_Images/til_gajak.jpg" alt="Traditional Til Gajak" class="carousel-img" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.5s ease-in-out;">
                    <img src="assets/Home_Page/Farming_and_Field.png" alt="Punjabi Farmer" class="carousel-img" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.5s ease-in-out;">
                    <img src="assets/Tourism_Page_Images/Lush Green Field.jpg" alt="Fertile Fields" class="carousel-img" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.5s ease-in-out;">
                    <img src="assets/History_Page_Images/quila mubarak.jfif" alt="Qila Mubarak Fort" class="carousel-img" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.5s ease-in-out;">
                    <img src="assets/Culture_Page_Images/Punjab_True_Hospitality.png" alt="Royal Wedding Feast" class="carousel-img" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.5s ease-in-out;">
                    <img src="assets/History_Page_Images/Sikh_Empire_Maharaja_Ranjit_Singh.jpg" alt="Maharaja Banquet" class="carousel-img" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.5s ease-in-out;">
                </div>
            </div>
            <style>
                #food-gallery-slider .carousel-img.active { opacity: 1 !important; z-index: 2; }
            </style>
            <script>
                document.addEventListener('DOMContentLoaded', () => {
                    let foodImgs = document.querySelectorAll('#food-gallery-slider .carousel-img');
                    if(foodImgs.length > 0) {
                        let idx = 0;
                        setInterval(() => {
                            foodImgs[idx].classList.remove('active');
                            idx = (idx + 1) % foodImgs.length;
                            foodImgs[idx].classList.add('active');
                        }, 2000);
                    }
                });
            </script>
        </div>
    </section>`;

if (regex.test(content)) {
    const newContent = content.replace(regex, newCarousel);
    fs.writeFileSync(path, newContent, 'utf8');
    console.log('Successfully updated food.html');
} else {
    console.log('Could not find tags with regex.');
}
