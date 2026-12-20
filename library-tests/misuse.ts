// Wrong uses of the types of the library. The compiler must refuse each line that ends with "does not compile: <why>", and no other line.
// library-tests/types.test.ts compiles this file as an application would, and builder/tsconfig.json leaves it out of the type check of the project.
import 'confection';

const button = document.createElement('cf-button');
button.variant = 'loud'; // does not compile: a variant is one of the listed values
button.size = 'xl'; // does not compile: a size is sm, md or lg
button.disabled = 'yes'; // does not compile: disabled is true or false
button.type = 'link'; // does not compile: a button type is button, submit or reset
button.iconStart = 'no-such-icon'; // does not compile: an icon is one of the icon set
button.colour = 'red'; // does not compile: a button has no such setting
button.variant = 'primary';

const select = document.createElement('cf-select');
select.error = 3; // does not compile: an error is a text

const banner = document.createElement('cf-alert-banner');
banner.addEventListener('cf-close', (event) => event.detail.reason === 'timeout'); // does not compile: the reason is close-button only
banner.addEventListener('cf-close', (event) => event.detail.by); // does not compile: the event carries no such detail
