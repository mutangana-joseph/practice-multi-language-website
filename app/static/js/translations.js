const languageSelector = document.getElementById("user-lang");
const overlay = document.getElementById('overlay')
const loadMessage = document.getElementById("load-message");
const loading = document.getElementById("loading")
const errorCircle = document.getElementById('error-circle');
const rwError = "Mwihangane guhindura mukinyarwanda ntibyagenze neza.";
const enError = "Changing language to English failed.";
let selectedLanguage = languageSelector.value;


function loadContents(language, loadingMessage, errorMessage) {
    overlay.style.display = 'flex';
    loadMessage.textContent = loadingMessage;
    loading.style.display = 'flex';
    fetch(`/static/translations/${language}/home.json`)
        .then(response => {

            if (!response.ok) {
                throw new Error(errorMessage)
            }
            return response.json()
        })
        .then(data => {

            document.querySelectorAll("[data-i18n]").forEach(element => {
                const key = element.getAttribute("data-i18n");
                element.textContent = data[key];

            });
            selectedLanguage = language;
            overlay.style.display = 'none';

        })
        .catch(error => {
            setTimeout(function () {
                loading.style.display = 'none';
                errorCircle.style.display = 'flex';
                loadMessage.textContent = error.message;
                setTimeout(function () {
                    overlay.style.display = 'none';
                    loading.style.display = 'none';
                    errorCircle.style.display = 'none';
                    languageSelector.value = selectedLanguage;

                }, 2000)

            }, 2000)


        });

}

languageSelector.addEventListener('change', function () {

    if (languageSelector.value === 'rw') {
        loadContents("rw", "Guhindura ururimi", rwError);

    }
    else if (languageSelector.value === 'en') {
        loadContents("en", "Please wait", enError);

    }

})


loadContents("en", "Loading contents", enError);