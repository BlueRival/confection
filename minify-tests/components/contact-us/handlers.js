export function send({ event, values, send: tell }) {
  event.preventDefault();
  tell('send', event.detail.answers);
  values.sent = true;
}
