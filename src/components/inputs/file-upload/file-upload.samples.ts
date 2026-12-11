import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Single file', tag: 'bx-file-upload', settings: { label: 'Upload your report', hint: 'One PDF, up to 5 MB.', accept: '.pdf', maxSize: 5242880 }, html: '' },
  { name: 'Several images, required', tag: 'bx-file-upload', settings: { label: 'Attach photos', hint: 'PNG or JPG, up to 2 MB each.', multiple: true, accept: '.png,.jpg', maxSize: 2097152, required: true }, html: '' },
  { name: 'With an error', tag: 'bx-file-upload', settings: { label: 'Upload your report', error: 'Select a file to upload', required: true }, html: '' },
];
