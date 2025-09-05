document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('book-form');
    const tituloInput = document.getElementById('titulo');
    const autorInput = document.getElementById('autor');
    const isbnInput = document.getElementById('isbn');
    const generoInput = document.getElementById('genero');
    const editoraSelect = document.getElementById('editora');
    const anoInput = document.getElementById('ano');
    const paginasInput = document.getElementById('paginas');
    const estadoInput = document.getElementById('estado');
    const precoInput = document.getElementById('preco');
    const sinopseTextarea = document.getElementById('sinopse');
    const successMessage = document.getElementById('success-message');

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        let isFormValid = true;
        clearAllErrors();

        // --- Validação do Título ---
        const tituloValue = tituloInput.value.trim();
        if (tituloValue === '') {
            setError(tituloInput, 'O título é obrigatório.');
            isFormValid = false;
        } else if (tituloValue.length < 3) {
            setError(tituloInput, 'O título deve ter no mínimo 3 caracteres.');
            isFormValid = false;
        } else {
            setSuccess(tituloInput);
        }

        // --- Validação do Autor ---
        if (autorInput.value.trim() === '') {
            setError(autorInput, 'O nome do autor é obrigatório.');
            isFormValid = false;
        } else {
            setSuccess(autorInput);
        }

        // --- Validação do ISBN ---
        const isbnRegex = /^\d{13}$/; 
        if (!isbnRegex.test(isbnInput.value.trim())) {
            setError(isbnInput, 'O ISBN deve conter exatamente 13 números.');
            isFormValid = false;
        } else {
            setSuccess(isbnInput);
        }
        
        // --- Validação do Gênero ---
        if (generoInput.value.trim() === '') {
            setError(generoInput, 'O gênero é obrigatório.');
            isFormValid = false;
        } else {
            setSuccess(generoInput);
        }

        // --- Validação da Editora ---
        if (editoraSelect.value === '') {
            setError(editoraSelect, 'Por favor, selecione uma editora.');
            isFormValid = false;
        } else {
            setSuccess(editoraSelect);
        }

        // --- Validação do Ano ---
        const anoValue = anoInput.value;
        const anoAtual = new Date().getFullYear();
        if (anoValue === '' || anoValue < 1000 || anoValue > anoAtual) {
            setError(anoInput, `O ano deve ser válido (entre 1000 e ${anoAtual}).`);
            isFormValid = false;
        } else {
            setSuccess(anoInput);
        }

        // --- Validação do Número de Páginas ---
        if (paginasInput.value <= 0) {
            setError(paginasInput, 'O número de páginas deve ser maior que zero.');
            isFormValid = false;
        } else {
            setSuccess(paginasInput);
        }
        
        // --- Validação do Estado de Conservação ---
        if (estadoInput.value.trim() === '') {
            setError(estadoInput, 'O estado de conservação é obrigatório.');
            isFormValid = false;
        } else {
            setSuccess(estadoInput);
        }

        // --- Validação do Preço ---
        if (precoInput.value <= 0) {
            setError(precoInput, 'O preço deve ser um valor positivo.');
            isFormValid = false;
        } else {
            setSuccess(precoInput);
        }

        // --- Validação da Sinopse ---
        if (sinopseTextarea.value.trim().length < 20) {
            setError(sinopseTextarea, 'A sinopse deve ter no mínimo 20 caracteres.');
            isFormValid = false;
        } else {
            setSuccess(sinopseTextarea);
        }

        if (isFormValid) {
            successMessage.classList.remove('hidden');
            form.reset(); 
            clearAllErrors(); 

            setTimeout(function() {
                successMessage.classList.add('hidden');
            }, 5000);
        }
    });

    function setError(element, message) {
        const formControl = element.parentElement;
        const errorMessage = formControl.querySelector('.error-message');
        
        formControl.classList.add('error');
        formControl.classList.remove('success');
        errorMessage.innerText = message;
    }

    function setSuccess(element) {
        const formControl = element.parentElement;
        const errorMessage = formControl.querySelector('.error-message');

        formControl.classList.add('success');
        formControl.classList.remove('error');
        errorMessage.innerText = ''; 
    }

    function clearAllErrors() {
        const formControls = form.querySelectorAll('.form-control');
        formControls.forEach(function(control) {
            control.classList.remove('error');
            control.classList.remove('success');
        });
    }
});