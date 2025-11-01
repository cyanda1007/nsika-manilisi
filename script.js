let submissionCount = 0;
  emailjs.init("CTjKhB4HkPVy6tehZ");

  document.getElementById('opinion-form').addEventListener('submit', (e) => {
    e.preventDefault()

    const country = document.getElementById('country').value;
    const email = document.getElementById('email').value;
    const opinion = document.getElementById('opinion').value;

    const templateParams = {
        country: country,
        email: email,
        opinion: opinion
    };


    emailjs.send('service_ycc6zar', 'template_7i5rc6j', templateParams)
        .then((response) => {
            console.log('SUCCESS!', response.status, response.text);
            submissionCount++;
            document.getElementById('submission-count').innerText = `Submissions: ${submissionCount}`;
            document.getElementById('opinion-form').reset();
        }, (err) => {
            console.log('FAILED...', err);
        });

      })