document.addEventListener("DOMContentLoaded", function() {
    document.body.classList.add('fade-in-out');
    setTimeout(function() {
        document.body.classList.add('show');
    }, 10);

    document.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const href = this.href;
            document.body.classList.remove('show');
            setTimeout(function() {
                window.location.href = href;
            }, 500);
        });
    });
});

// Fetch all the forms
const forms = document.querySelectorAll('.needs-validation');

Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
        if (!form.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
        }

        form.classList.add('was-validated');
    }, false);
});

document.getElementById('submitButton').addEventListener('click', function (event) {
    event.preventDefault(); // prevent submission

    var form = document.querySelector('.needs-validation');

    if (form.checkValidity()) {
        var myModal = new bootstrap.Modal(document.getElementById('exampleModal'));
        myModal.show();
    } else {
        form.classList.add('was-validated');
    }
});