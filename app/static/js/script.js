const nav = document.getElementById('nav');
const cards = document.querySelectorAll('.card')


    cards.forEach(card => {
        card.addEventListener('mouseover', function () {
        card.style.marginTop = '1rem';
        card.style.transition = '0.5s';
        
        })

    });

    cards.forEach(card => {
    card.addEventListener('mouseout', function () {
        card.style.marginTop = '0px';
        card.style.transition = '0.5s';
       
    })

    });



