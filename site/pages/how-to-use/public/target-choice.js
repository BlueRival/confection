// The choice of the build target in the guide: the page shows the steps of the chosen target and leaves out those of the others. Each part of the guide with
// such steps starts with the same choice, and they change together. The address can name the target, such as ?target=vue. Without this script the page
// shows the steps of every target, each under its name. Steps that several targets share name all of them.
{
  const choices = [...document.querySelectorAll('.confection-target-choice')];
  const parts = [...document.querySelectorAll('.confection-target')];
  const radios = choices.flatMap((choice) => [...choice.querySelectorAll('input')]);

  const show = (target) => {
    for (const part of parts) {
      part.hidden = !part.dataset.target.split(' ').includes(target);
    }
    for (const radio of radios) {
      radio.checked = radio.value === target;
    }
  };

  for (const choice of choices) {
    choice.addEventListener('change', ({ target: radio }) => {
      // The parts above can change their height, and the choice that the visitor uses stays where it is.
      const before = choice.getBoundingClientRect().top;
      show(radio.value);
      scrollBy({ top: choice.getBoundingClientRect().top - before, behavior: 'instant' });
      const address = new URL(location.href);
      address.searchParams.set('target', radio.value);
      history.replaceState(null, '', address);
    });
    choice.hidden = false;
  }
  for (const name of document.querySelectorAll('.confection-target-name')) {
    name.hidden = true;
  }
  const named = new URLSearchParams(location.search).get('target');
  const first = radios.find(({ value }) => value === named) ?? radios[0];
  if (first) {
    show(first.value);
    // The browser went to the part of the address before the other steps were left out.
    if (location.hash.length > 1) {
      document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
    }
  }
}
