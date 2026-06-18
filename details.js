const mainImg = document.querySelector('.main-img');
const thumbnails = document.querySelectorAll('.thumbnails img');

thumbnails.forEach(function(thumb) {
 
    thumb.addEventListener('click', function() {
        mainImg.src = this.src;
        mainImg.alt = this.alt;
    });
});

const reviewerNameInput = document.getElementById('reviewerName');
const reviewTextInput = document.getElementById('reviewText');
const addReviewBtn = document.getElementById('addReviewBtn');
const reviewsList = document.getElementById('reviewsList');

const storageKey = 'product_reviews';

function displayReviews() {
  
    reviewsList.innerHTML = '';
    
    let savedReviews = [];
    try {
        savedReviews = JSON.parse(localStorage.getItem(storageKey)) || [];
    } catch (e) {
    console.error("Ошибка чтения отзывов:", e); 
}

    savedReviews.forEach(function(review) {
        const reviewDiv = document.createElement('div');
        reviewDiv.classList.add('review-card');
        
        reviewDiv.innerHTML = `
            <strong class="review-author"></strong>
            <p class="review-body" style="margin-top: 5px;"></p>
        `;
        
        reviewDiv.querySelector('.review-author').textContent = review.name;
        reviewDiv.querySelector('.review-body').textContent = review.text;
        reviewsList.appendChild(reviewDiv);
    });
}

addReviewBtn.addEventListener('click', function() {

    const name = reviewerNameInput.value.trim();
    const text = reviewTextInput.value.trim();

    if (name === '' || text === '') {
        alert('Пожалуйста, заполните имя и текст отзыва!');
        return;
    }

    const newReview = {
        name: name,
        text: text
    };

    let savedReviews = [];
    try {
        savedReviews = JSON.parse(localStorage.getItem(storageKey)) || [];
    } catch (e) {
    console.error("Ошибка чтения отзывов:", e); 
}
    savedReviews.push(newReview);

    localStorage.setItem(storageKey, JSON.stringify(savedReviews));

    reviewerNameInput.value = '';
    reviewTextInput.value = '';

    displayReviews();
});

displayReviews();