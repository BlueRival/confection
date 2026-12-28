// The lists of the sample components in the preview of the brand builder. The page itself holds everything that is text.
const set = (selector, values) => Object.assign(document.querySelector(selector), values);

set('#navigation', {
  items: [
    { href: '#home', label: 'Home' },
    { href: '#orders', label: 'Orders', current: true },
    { href: '#customers', label: 'Customers' },
  ],
});
set('#bars', {
  data: [
    { label: 'Mon', value: 34 },
    { label: 'Tue', value: 41 },
    { label: 'Wed', value: 29 },
    { label: 'Thu', value: 47 },
    { label: 'Fri', value: 58 },
  ],
  valueLabel: 'Orders',
});
set('#delivery', {
  options: [
    { value: 'home', label: 'To the door' },
    { value: 'shop', label: 'Pick up in the shop' },
  ],
});
set('#orders', {
  columns: [
    { key: 'order', label: 'Order', sortable: true },
    { key: 'customer', label: 'Customer', sortable: true },
    { key: 'city', label: 'City' },
    { key: 'total', label: 'Total', numeric: true, align: 'end' },
  ],
  rows: [
    { id: '1042', order: '1042', customer: 'Jordan Reyes', city: 'Denver', total: '$84.00' },
    { id: '1043', order: '1043', customer: 'Sam Okafor', city: 'Austin', total: '$129.50' },
    { id: '1044', order: '1044', customer: 'Robin Lee', city: 'Boston', total: '$42.25' },
  ],
  selectedIds: ['1043'],
});

// A link or a form of the preview leads nowhere.
document.addEventListener('click', (event) => {
  if (event.composedPath().some((node) => node instanceof HTMLAnchorElement)) {
    event.preventDefault();
  }
});
document.addEventListener('submit', (event) => event.preventDefault());
