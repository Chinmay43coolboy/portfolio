const projectBrief = document.querySelector('#project-brief');
const briefStatus = document.querySelector('#brief-status');

projectBrief.addEventListener('submit', async event => {
  event.preventDefault();
  const endpoint = projectBrief.dataset.endpoint;
  if (!endpoint) {
    briefStatus.textContent = 'Online submissions are not set up yet. Email Chinmay directly at Chinmaydadhich17@gmail.com.';
    return;
  }

  const submitButton = event.submitter || projectBrief.querySelector('[type="submit"]');
  submitButton.disabled = true;
  briefStatus.textContent = 'Sending your brief…';

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(projectBrief)
    });
    if (!response.ok) throw new Error('Submission failed');
    projectBrief.reset();
    briefStatus.textContent = 'Thanks! Your project brief was sent.';
  } catch {
    briefStatus.textContent = 'Could not send your brief. Please try again or email Chinmaydadhich17@gmail.com.';
  } finally {
    submitButton.disabled = false;
  }
});
